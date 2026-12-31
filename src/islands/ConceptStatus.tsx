import { useEffect, useState } from 'preact/hooks';
import { load } from '../lib/progress';
import { conceptMastery } from '../lib/stats';

type Props = { conceptId: string; unitIds: string[]; questionIds: string[]; base: string };

export default function ConceptStatus({ conceptId, unitIds, questionIds }: Props) {
  const [m, setM] = useState<{ mastery: number; solid: boolean; started: boolean } | null>(null);
  useEffect(() => {
    load().then((doc) => conceptMastery(doc, [{ id: conceptId, title: '', goals: [], module: '', unitIds, questionIds }])).then((r) => setM(r.get(conceptId)!));
  }, []);
  if (!m || !m.started) return <p class="small muted">아직 시작 전 · 카드 {unitIds.length}장 · 문제 {questionIds.length}개</p>;
  return (
    <div class="small" style="margin:6px 0">
      <span>숙련도 {Math.round(m.mastery * 100)}%{m.solid ? ' · 탄탄 ✓' : ''}</span>
      <div class="bar" aria-hidden="true"><span style={`width:${Math.round(m.mastery * 100)}%`} /></div>
    </div>
  );
}
