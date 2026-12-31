import { useEffect, useState } from 'preact/hooks';
import { loadContent, type ContentData } from '../lib/client';
import { load, type ProgressDoc } from '../lib/progress';
import { isDue } from '../lib/srs';
import { conceptMastery, goalProgress, minimumDone, weekSummary, type ConceptMastery } from '../lib/stats';
import { kstDay, daysBetween } from '../lib/dates';
import { GOAL_INFO, GOALS } from '../lib/goals';

type Props = { base: string };
const DOW = ['월', '화', '수', '목', '금', '토', '일'];

export default function Today({ base }: Props) {
  const [doc, setDoc] = useState<ProgressDoc | null>(null);
  const [c, setC] = useState<ContentData | null>(null);
  const [mastery, setMastery] = useState<Map<string, ConceptMastery> | null>(null);

  useEffect(() => {
    Promise.all([load(), loadContent(base)]).then(async ([d, content]) => {
      setDoc(d);
      setC(content);
      setMastery(await conceptMastery(d, content.index));
    });
  }, []);

  if (!doc || !c || !mastery) return <p class="muted">불러오는 중…</p>;

  const today = kstDay(new Date());
  const min = minimumDone(doc, today);
  const due = c.units.filter((u) => isDue(doc, u.unitId)).length;
  const fresh = c.units.filter((u) => !doc.cards[u.unitId]).length;
  const week = weekSummary(doc);
  const goals = goalProgress(c.index, mastery, c.planned);
  const exam = doc.settings.examDates.saa;
  const dday = exam ? daysBetween(today, exam) : null;
  const nextConcept = c.index.find((x) => !mastery.get(x.id)?.started);
  const backupAge = doc.lastBackupAt ? daysBetween(kstDay(doc.lastBackupAt), today) : null;
  const hasData = doc.reviewLog.length > 0 || doc.quizAttempts.length > 0;

  return (
    <div>
      <div class="panel">
        <div class="row" style="justify-content:space-between">
          <strong>오늘의 미니멈</strong>
          {dday !== null && dday >= 0 && <span class="chip saa">SAA D-{dday}</span>}
        </div>
        {min.done ? (
          <p class="ok" style="margin:6px 0"><strong>미니멈 완료! 오늘은 여기까지 해도 충분해요.</strong></p>
        ) : (
          <p class="small muted" style="margin:6px 0">카드 10장 또는 퀴즈 5문제면 오늘 할 일 끝. (카드 {min.reviews}/10 · 퀴즈 {min.answers}/5)</p>
        )}
        <div class="row">
          <a class="btn primary" style="flex:1" href={`${base}review/`}>
            복습 {due > 0 ? `${due}장` : ''}{due === 0 && fresh > 0 ? '새 카드' : ''}
          </a>
          <a class="btn" style="flex:1" href={`${base}quiz/`}>퀴즈 5분</a>
        </div>
        {nextConcept && (
          <p class="small" style="margin-bottom:0">
            다음에 읽을 개념: <a href={`${base}concepts/${nextConcept.id}/`}>{nextConcept.title}</a>
          </p>
        )}
      </div>

      <div class="panel">
        <div class="row" style="justify-content:space-between">
          <strong>이번 주</strong>
          <span class="small muted">
            {week.thisWeek}/{week.target}일{week.streakWeeks > 0 ? ` · ${week.streakWeeks}주 연속 목표 달성` : ''}
          </span>
        </div>
        <div class="week" style="margin-top:8px">
          {week.week.map((d, k) => (
            <div class={`d ${d.studied ? 'on' : ''} ${d.isToday ? 'today' : ''}`} title={d.day}>{DOW[k]}</div>
          ))}
        </div>
        <p class="small muted" style="margin-bottom:0">쉰 날은 빚이 아니에요. 주 {week.target}일이면 목표 달성.</p>
      </div>

      <div class="panel">
        <strong>목표별 진도</strong>
        <p class="small muted" style="margin:2px 0 8px">각 목표의 전체 출제 범위 개념 대비, 시험 즈음에 기억할 확률로 계산해요.</p>
        {GOALS.map((g) => {
          const p = goals[g];
          return (
            <div style="margin:8px 0">
              <div class="row small" style="justify-content:space-between">
                <span><span class={`chip ${g}`}>{GOAL_INFO[g].short}</span> {GOAL_INFO[g].ko}</span>
                <span><strong>{p.pct.toFixed(p.pct < 10 && p.pct > 0 ? 1 : 0)}%</strong> <span class="muted">· 작성 {p.written}/{p.planned}</span></span>
              </div>
              <div class="bar"><span style={`width:${Math.min(100, p.pct)}%`} /></div>
            </div>
          );
        })}
        <a class="small" href={`${base}find/#roadmap`}>전체 범위 보기</a>
      </div>

      {hasData && (backupAge === null || backupAge >= 7) && (
        <div class="panel small">
          <strong>백업할 때가 됐어요.</strong> 진도는 이 브라우저에만 저장돼요. (iPhone Safari는 7일 동안 안 쓰면 지울 수 있어요.){' '}
          <a href={`${base}settings/`}>내보내기</a>
        </div>
      )}
    </div>
  );
}
