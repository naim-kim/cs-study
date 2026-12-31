import { useEffect, useState } from 'preact/hooks';
import { load, save, exportJson, parseImport, merge, emptyDoc, type ProgressDoc } from '../lib/progress';

export default function Settings() {
  const [doc, setDoc] = useState<ProgressDoc | null>(null);
  const [msg, setMsg] = useState('');
  const [pending, setPending] = useState<ProgressDoc | null>(null);

  useEffect(() => {
    load().then(setDoc);
  }, []);
  if (!doc) return <p class="muted">불러오는 중…</p>;

  async function update(patch: Partial<ProgressDoc['settings']>) {
    const next = { ...doc!, settings: { ...doc!.settings, ...patch } };
    await save(next);
    setDoc(next);
  }

  async function doExport() {
    const next = { ...doc!, lastBackupAt: new Date().toISOString() };
    await save(next);
    setDoc(next);
    const blob = new Blob([exportJson(next)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `cs-study-progress-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMsg('내보냈어요. 파일을 다른 기기에서 가져오기 하면 진도가 합쳐져요.');
  }

  async function onFile(e: Event) {
    const f = (e.target as HTMLInputElement).files?.[0];
    if (!f) return;
    try {
      setPending(parseImport(await f.text()));
      setMsg('');
    } catch (err) {
      setMsg(`가져오기 실패: ${(err as Error).message}`);
    }
  }

  async function apply(mode: 'merge' | 'replace') {
    const next = mode === 'merge' ? merge(doc!, pending!) : { ...pending!, deviceId: doc!.deviceId };
    await save(next);
    setDoc(next);
    setPending(null);
    setMsg(mode === 'merge' ? '합쳤어요.' : '바꿨어요.');
  }

  return (
    <div>
      <div class="panel">
        <strong>진도 백업 (내보내기 · 가져오기)</strong>
        <p class="small muted">진도는 이 브라우저(IndexedDB)에만 있어요. 기기를 옮길 때나 1주일에 한 번 내보내 두세요. 온라인 동기화는 나중에 추가돼요.</p>
        <p class="small">카드 기록 {Object.keys(doc.cards).length}장 · 복습 {doc.reviewLog.length}회 · 퀴즈 {doc.quizAttempts.length}회{doc.lastBackupAt && ` · 마지막 백업 ${doc.lastBackupAt.slice(0, 10)}`}</p>
        <div class="row">
          <button class="btn primary" onClick={doExport}>내보내기</button>
          <label class="btn">
            가져오기
            <input type="file" accept="application/json,.json" class="sr-only" onChange={onFile} />
          </label>
        </div>
        {pending && (
          <div class="panel small">
            <p>파일: 복습 {pending.reviewLog.length}회 · 퀴즈 {pending.quizAttempts.length}회</p>
            <div class="row">
              <button class="btn primary" onClick={() => apply('merge')}>합치기 (추천)</button>
              <button class="btn" onClick={() => apply('replace')}>이 파일로 바꾸기</button>
              <button class="btn" onClick={() => setPending(null)}>취소</button>
            </div>
          </div>
        )}
        {msg && <p class="small" role="status">{msg}</p>}
      </div>

      <div class="panel">
        <strong>학습 설정</strong>
        <label class="small" style="display:block;margin-top:10px">
          목표 기억률 (desired retention): {Math.round(doc.settings.desiredRetention * 100)}%
          <input type="range" min="0.8" max="0.95" step="0.01" value={doc.settings.desiredRetention} style="width:100%"
            onChange={(e) => update({ desiredRetention: Number((e.target as HTMLInputElement).value) })} />
          <span class="muted">높을수록 복습이 늘어요. FSRS 문서 예시는 90%.</span>
        </label>
        <label class="small" style="display:block;margin-top:10px">
          하루 새 카드 수
          <input type="number" min="0" max="100" value={doc.settings.newPerDay}
            onChange={(e) => update({ newPerDay: Number((e.target as HTMLInputElement).value) })} />
        </label>
        <label class="small" style="display:block;margin-top:10px">
          주간 목표 공부 일수
          <input type="number" min="1" max="7" value={doc.settings.weeklyTarget}
            onChange={(e) => update({ weeklyTarget: Number((e.target as HTMLInputElement).value) })} />
        </label>
        <label class="small" style="display:block;margin-top:10px">
          SAA 시험일
          <input type="text" inputMode="numeric" placeholder="YYYY-MM-DD" value={doc.settings.examDates.saa ?? ''}
            onChange={(e) => {
              const v = (e.target as HTMLInputElement).value.trim();
              if (!v || /^\d{4}-\d{2}-\d{2}$/.test(v)) update({ examDates: { ...doc.settings.examDates, saa: v } });
            }} />
        </label>
      </div>

      <div class="panel small">
        <strong>초기화</strong>
        <p class="muted">먼저 내보내기를 해 두세요. 되돌릴 수 없어요.</p>
        <button class="btn" onClick={async () => {
          if (!confirm('이 브라우저의 진도를 모두 지울까요? 되돌릴 수 없어요.')) return;
          const fresh = emptyDoc();
          await save(fresh);
          setDoc(fresh);
          setMsg('지웠어요.');
        }}>진도 지우기</button>
      </div>
    </div>
  );
}
