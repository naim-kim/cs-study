import { useEffect, useState } from 'preact/hooks';
import { loadContent, param, shuffle } from '../lib/client';
import type { Unit } from '../lib/units';
import { load, save, type ProgressDoc } from '../lib/progress';
import { review, previewLabels, isDue, type Grade } from '../lib/srs';
import { kstDay } from '../lib/dates';
import { GOAL_INFO, type Goal } from '../lib/goals';

type Props = { base: string };

const GRADES: { g: Grade; label: string }[] = [
  { g: 1, label: '다시' },
  { g: 2, label: '어려움' },
  { g: 3, label: '알맞음' },
  { g: 4, label: '쉬움' },
];

/** New units first seen today (KST). */
function newToday(doc: ProgressDoc): number {
  const today = kstDay(new Date());
  const firstSeen = new Map<string, string>();
  for (const r of doc.reviewLog) if (!firstSeen.has(r.unitId)) firstSeen.set(r.unitId, kstDay(r.reviewTime));
  return [...firstSeen.values()].filter((d) => d === today).length;
}

export function buildQueue(doc: ProgressDoc, units: Unit[], opts: { concept?: string | null; goal?: string | null }): Unit[] {
  let pool = units;
  if (opts.concept) pool = pool.filter((u) => u.conceptId === opts.concept);
  if (opts.goal) pool = pool.filter((u) => u.goals.includes(opts.goal as Goal));
  const now = new Date();
  const due = pool.filter((u) => isDue(doc, u.unitId, now));
  const fresh = pool.filter((u) => !doc.cards[u.unitId]);
  const room = opts.concept ? fresh.length : Math.max(0, doc.settings.newPerDay - newToday(doc));
  // Due cards mixed across concepts (interleaving for review), then new cards in content order.
  return [...shuffle(due), ...fresh.slice(0, room)];
}

export default function Review({ base }: Props) {
  const [doc, setDoc] = useState<ProgressDoc | null>(null);
  const [queue, setQueue] = useState<Unit[]>([]);
  const [shown, setShown] = useState(false);
  const [typed, setTyped] = useState('');
  const [labels, setLabels] = useState<Record<Grade, string> | null>(null);
  const [done, setDone] = useState(0);
  const [ready, setReady] = useState(false);
  const concept = typeof location !== 'undefined' ? param('concept') : null;
  const goal = typeof location !== 'undefined' ? param('goal') : null;

  useEffect(() => {
    Promise.all([load(), loadContent(base)]).then(([d, c]) => {
      setDoc(d);
      setQueue(buildQueue(d, c.units, { concept, goal }));
      setReady(true);
    });
  }, []);

  const cur = queue[0];
  useEffect(() => {
    if (doc && cur) previewLabels(doc, cur.unitId).then(setLabels);
  }, [cur?.unitId, doc]);

  if (!ready) return <p class="muted">불러오는 중…</p>;
  if (!cur)
    return (
      <div class="panel">
        <p><strong>{done > 0 ? `오늘 ${done}장 복습 완료!` : '지금 복습할 카드가 없어요.'}</strong></p>
        <p class="small muted">{done > 0 ? '미니멈 했으면 오늘은 끝이에요.' : '새 개념을 읽거나 퀴즈를 풀어 보세요.'}</p>
        <div class="row">
          <a class="btn primary" href={`${base}quiz/`}>퀴즈 풀기</a>
          <a class="btn" href={`${base}find/`}>개념 찾기</a>
        </div>
      </div>
    );

  async function rate(g: Grade) {
    if (!doc) return;
    const next = await review(doc, cur.unitId, g);
    await save(next);
    setDoc(next);
    setDone(done + 1);
    const rest = queue.slice(1);
    // Cards due again within 20 minutes (learning steps) come back later in this session.
    const due = new Date(next.cards[cur.unitId].fsrs.dueAt).getTime();
    if (due - Date.now() < 20 * 60000) rest.push(cur);
    setQueue(rest);
    setShown(false);
    setTyped('');
  }

  return (
    <div>
      <div class="row small muted">
        <span>남은 카드 {queue.length}</span>
        <span>· 오늘 {done}장</span>
        {concept && <span>· {cur.conceptTitle}만</span>}
        {goal && <span>· {GOAL_INFO[goal as Goal]?.short}만</span>}
      </div>
      <div class="panel flash">
        <div class="chips">
          {cur.goals.map((g) => <span class={`chip ${g}`}>{GOAL_INFO[g].short}</span>)}
          <span class="chip plain">{cur.conceptTitle}</span>
        </div>
        <div class="prompt">{cur.prompt}</div>
        {!shown && (
          <textarea rows={2} placeholder="먼저 떠올려서 적어 보기 (선택)" value={typed} onInput={(e) => setTyped((e.target as HTMLTextAreaElement).value)} aria-label="내 답" />
        )}
        {shown && (
          <div class="answer">
            {typed && <p class="small muted">내 답: {typed}</p>}
            <div>{cur.answer}</div>
            {cur.why && <p class="small muted">왜? {cur.why}</p>}
            <p class="small"><a href={`${base}concepts/${cur.conceptId}/`}>개념 페이지 보기</a></p>
          </div>
        )}
      </div>
      <div class="rate">
        {!shown ? (
          <button class="btn primary block" style="min-height:56px" onClick={() => setShown(true)}>정답 보기</button>
        ) : (
          <div class="grid4">
            {GRADES.map(({ g, label }) => (
              <button class={`btn ${g === 3 ? 'primary' : ''}`} onClick={() => rate(g)}>
                {label}
                <small>{labels?.[g] ?? ''}</small>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
