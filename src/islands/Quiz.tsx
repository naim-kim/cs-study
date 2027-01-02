import { useEffect, useMemo, useState } from 'preact/hooks';
import { loadContent, normalise, param, shuffle, type QuestionData } from '../lib/client';
import { load, save, uuid, type ProgressDoc, type QuizAttempt } from '../lib/progress';
import { latestQuizResults } from '../lib/stats';
import { GOAL_INFO, GOALS, type Goal } from '../lib/goals';

type Props = { base: string; mock?: boolean };

/** Official SAA-C03 format: 65 questions in 130 minutes (exam guide). Other goals: 2 minutes per question. */
const MOCK_FORMAT: Partial<Record<Goal, { count: number; minutes: number }>> = {
  saa: { count: 65, minutes: 130 },
};

type Answer = { given: unknown; correct: boolean; sure: boolean; ms: number };

// A question as shown: choices shuffled, with a map back to the original index.
type Shown = QuestionData & { order: number[] };

function prepare(q: QuestionData): Shown {
  const n = q.choices?.length ?? 0;
  return { ...q, order: shuffle(Array.from({ length: n }, (_, i) => i)) };
}

function check(q: Shown, given: unknown): boolean {
  if (q.type === 'mcq') return given === q.answer;
  if (q.type === 'multi') {
    const a = [...(q.answer as number[])].sort().join(',');
    return [...((given as number[]) ?? [])].sort().join(',') === a;
  }
  if (q.type === 'order') return ((given as number[]) ?? []).join(',') === q.choices!.map((_, i) => i).join(',');
  const typed = normalise(String(given ?? ''));
  return typed.length > 0 && (q.answer as string[]).some((a) => normalise(a) === typed);
}

function answerText(q: Shown): string {
  if (q.type === 'mcq') return q.choices![q.answer as number];
  if (q.type === 'multi') return (q.answer as number[]).map((i) => q.choices![i]).join(' / ');
  if (q.type === 'order') return q.choices!.join(' → ');
  return (q.answer as string[])[0];
}

export default function Quiz({ base, mock = false }: Props) {
  const [doc, setDoc] = useState<ProgressDoc | null>(null);
  const [all, setAll] = useState<QuestionData[] | null>(null);
  const [qs, setQs] = useState<Shown[]>([]);
  const [i, setI] = useState(0);
  const [given, setGiven] = useState<unknown>(null);
  const [sure, setSure] = useState(true);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [started, setStarted] = useState<number>(0);
  const [qStart, setQStart] = useState<number>(0);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [finished, setFinished] = useState(false);
  const [goal, setGoal] = useState<Goal | null>(null);
  const concept = typeof location !== 'undefined' ? param('concept') : null;

  useEffect(() => {
    Promise.all([load(), loadContent(base)]).then(([d, c]) => {
      setDoc(d);
      setAll(c.questions);
      const g = param('goal') as Goal | null;
      if (concept) begin(d, c.questions, null);
      else if (g && GOALS.includes(g)) begin(d, c.questions, g);
    });
  }, []);

  useEffect(() => {
    if (!deadline || finished) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [deadline, finished]);
  useEffect(() => {
    if (deadline && now > deadline && !finished) finish(answers);
  }, [now]);

  function begin(d: ProgressDoc, pool: QuestionData[], g: Goal | null) {
    let list = concept ? pool.filter((q) => q.conceptId === concept) : pool.filter((q) => !g || q.goals.includes(g));
    if (!concept) {
      // Weak first: never answered or last answer wrong, then the rest; mixed across concepts.
      const last = latestQuizResults(d);
      const weak = shuffle(list.filter((q) => last.get(q.qid) !== true));
      const strong = shuffle(list.filter((q) => last.get(q.qid) === true));
      list = [...weak, ...strong];
      if (mock) {
        const f = (g && MOCK_FORMAT[g]) || { count: 40, minutes: 80 };
        list = shuffle(list.slice(0, f.count));
        const minutes = Math.round((f.minutes / f.count) * list.length);
        setDeadline(Date.now() + minutes * 60000);
      } else list = list.slice(0, 10);
    }
    setGoal(g);
    setQs(list.map(prepare));
    setStarted(Date.now());
    setQStart(Date.now());
  }

  async function finish(final: Answer[]) {
    setFinished(true);
    if (!doc) return;
    const attempt: QuizAttempt = {
      id: uuid(),
      mode: mock ? 'mock' : 'quiz',
      goal: goal ?? undefined,
      conceptId: concept ?? undefined,
      startedAt: new Date(started).toISOString(),
      finishedAt: new Date().toISOString(),
      items: final.map((a, k) => ({ questionId: qs[k].qid, given: a.given, correct: a.correct, ms: a.ms })),
    };
    const next = { ...doc, quizAttempts: [...doc.quizAttempts, attempt] };
    await save(next);
    setDoc(next);
  }

  const q = qs[i];
  const [overridden, setOverridden] = useState(false);
  const result = useMemo(() => (q && checked ? overridden || check(q, given) : null), [checked, q, given, overridden]);

  if (!all) return <p class="muted">불러오는 중…</p>;

  if (!qs.length && !finished) {
    const counts = Object.fromEntries(GOALS.map((g) => [g, all.filter((x) => x.goals.includes(g)).length]));
    return (
      <div>
        <p class="muted small">{mock ? '실제 시험처럼 시간 제한이 있고, 해설은 끝나고 보여 줘요.' : '약한 문제부터 10개. 답하면 바로 해설이 나와요.'}</p>
        <ul class="list">
          {GOALS.filter((g) => counts[g] > 0).map((g) => (
            <li>
              <a href="#" onClick={(e) => { e.preventDefault(); begin(doc!, all, g); }}>
                <span class={`chip ${g}`}>{GOAL_INFO[g].short}</span> {GOAL_INFO[g].ko}
                <span class="muted small"> · 문제 {counts[g]}개{mock && g === 'saa' ? ' · 실전 65문항/130분 형식' : ''}</span>
              </a>
            </li>
          ))}
        </ul>
        {mock && <p class="small muted">문제가 형식보다 적으면 있는 만큼, 같은 문항당 시간으로 출제해요.</p>}
      </div>
    );
  }

  if (finished) {
    const right = answers.filter((a) => a.correct).length;
    const wrongSure = answers.filter((a) => !a.correct && a.sure).length;
    const weak = [...new Set(answers.map((a, k) => (!a.correct ? qs[k].conceptId : null)).filter(Boolean))] as string[];
    return (
      <div>
        <div class="panel">
          <p style="font-size:1.3rem;margin:0"><strong>{right} / {qs.length}</strong> <span class="muted small">({Math.round((100 * right) / Math.max(1, qs.length))}%)</span></p>
          {mock && goal === 'saa' && <p class="small muted">참고: 실제 시험은 환산 점수 100–1,000점, 합격 720점이에요. 정답률이 점수와 같지는 않아요.</p>}
          {wrongSure > 0 && <p class="small">확실하다고 했는데 틀린 문제 {wrongSure}개: 이런 문제가 가장 잘 고쳐져요. 해설을 꼭 읽어 보세요.</p>}
          {weak.length > 0 && (
            <p class="small">다시 볼 개념: {weak.map((c, k) => <>{k > 0 && ' · '}<a href={`${base}concepts/${c}/`}>{qs.find((x) => x.conceptId === c)!.conceptTitle}</a></>)}</p>
          )}
          <div class="row"><a class="btn primary" href={`${base}review/`}>카드 복습</a><a class="btn" href="">한 번 더</a></div>
        </div>
        <h2>해설</h2>
        {qs.map((x, k) => {
          const a = answers[k];
          return (
            <div class="panel small">
              <p style="margin-top:0"><strong class={a?.correct ? 'ok' : 'bad'}>{a?.correct ? '○' : a ? '×' : '–'}</strong> {x.stem}</p>
              <p><strong>정답:</strong> {answerText(x)}</p>
              <p class="muted">{x.explanation}</p>
              <a href={`${base}concepts/${x.conceptId}/`}>{x.conceptTitle}</a>
            </div>
          );
        })}
      </div>
    );
  }

  function submit() {
    setChecked(true);
    const a: Answer = { given, correct: check(q, given), sure, ms: Date.now() - qStart };
    const next = [...answers, a];
    setAnswers(next);
    if (mock) advance(next);
  }

  function advance(next = answers) {
    if (i + 1 >= qs.length) finish(next);
    else {
      setI(i + 1);
      setGiven(null);
      setChecked(false);
      setSure(true);
      setOverridden(false);
      setQStart(Date.now());
    }
  }

  const left = deadline ? Math.max(0, deadline - now) : 0;
  const showResult = checked && !mock;
  const sel = (orig: number) => (q.type === 'multi' ? ((given as number[]) ?? []).includes(orig) : given === orig);
  const cls = (orig: number) => {
    if (!showResult) return sel(orig) ? 'sel' : '';
    const ok = q.type === 'mcq' ? orig === q.answer : (q.answer as number[]).includes(orig);
    return ok ? 'right' : sel(orig) ? 'wrong' : '';
  };

  return (
    <div>
      <div class="row small muted">
        <span>{i + 1} / {qs.length}</span>
        {deadline && <span style="margin-left:auto">남은 시간 {Math.floor(left / 60000)}:{String(Math.floor((left % 60000) / 1000)).padStart(2, '0')}</span>}
      </div>
      <div class="bar" aria-hidden="true"><span style={`width:${(100 * i) / qs.length}%`} /></div>
      <div class="panel">
        <div class="chips"><span class="chip plain">{q.conceptTitle}</span>{q.type === 'multi' && <span class="chip plain">{(q.answer as number[]).length}개 고르기</span>}</div>
        <p style="font-weight:600;white-space:pre-wrap">{q.stem}</p>
        {(q.type === 'mcq' || q.type === 'multi') &&
          q.order.map((orig) => (
            <button
              class={`choice ${cls(orig)}`}
              disabled={checked}
              aria-pressed={sel(orig)}
              onClick={() => {
                if (q.type === 'mcq') setGiven(orig);
                else {
                  const cur = (given as number[]) ?? [];
                  setGiven(cur.includes(orig) ? cur.filter((x) => x !== orig) : [...cur, orig]);
                }
              }}
            >
              {q.choices![orig]}
            </button>
          ))}
        {q.type === 'short' && (
          <input type="text" value={(given as string) ?? ''} disabled={checked} placeholder="답 입력" aria-label="답"
            onInput={(e) => setGiven((e.target as HTMLInputElement).value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !checked) submit(); }} />
        )}
        {q.type === 'order' && <OrderPick q={q} given={(given as number[]) ?? []} setGiven={setGiven} disabled={checked} />}
        {showResult && (
          <div style="margin-top:10px">
            <p class={result ? 'ok' : 'bad'} style="margin:0"><strong>{result ? '맞았어요' : '아쉬워요'}</strong>{!result && <> · 정답: {answerText(q)}</>}</p>
            <p class="small">{q.explanation}</p>
            {q.type === 'short' && !result && String(given ?? '').trim() && (
              <button class="btn" style="min-height:36px;margin-bottom:6px" onClick={() => {
                // Typed answers can be right in other words: let the learner mark it, like a self-graded card.
                setOverridden(true);
                setAnswers(answers.map((a, k) => (k === answers.length - 1 ? { ...a, correct: true } : a)));
              }}>내 답도 맞아요</button>
            )}
            <a class="small" href={`${base}concepts/${q.conceptId}/`} style="display:block">개념 보기</a>
          </div>
        )}
      </div>
      <div class="rate">
        {!checked || mock ? (
          <>
            <div class="row small" role="radiogroup" aria-label="확신도" style="margin-bottom:6px">
              <span class="muted">확신도</span>
              <button class={`btn ${sure ? 'primary' : ''}`} style="min-height:36px" onClick={() => setSure(true)} aria-pressed={sure}>확실</button>
              <button class={`btn ${!sure ? 'primary' : ''}`} style="min-height:36px" onClick={() => setSure(false)} aria-pressed={!sure}>애매</button>
            </div>
            <button class="btn primary block" style="min-height:56px" onClick={submit}>{mock ? '다음' : '제출'}</button>
          </>
        ) : (
          <button class="btn primary block" style="min-height:56px" onClick={() => advance()}>{i + 1 >= qs.length ? '결과 보기' : '다음 문제'}</button>
        )}
      </div>
    </div>
  );
}

function OrderPick({ q, given, setGiven, disabled }: { q: Shown; given: number[]; setGiven: (v: number[]) => void; disabled: boolean }) {
  return (
    <div>
      <p class="small muted">순서대로 누르세요. 다시 누르면 빠져요.</p>
      {q.order.map((orig) => {
        const pos = given.indexOf(orig);
        return (
          <button class={`choice ${pos >= 0 ? 'sel' : ''}`} disabled={disabled}
            onClick={() => setGiven(pos >= 0 ? given.filter((x) => x !== orig) : [...given, orig])}>
            {pos >= 0 ? <strong>{pos + 1}. </strong> : '◻ '}{q.choices![orig]}
          </button>
        );
      })}
    </div>
  );
}
