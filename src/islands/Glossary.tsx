import { useMemo, useState } from 'preact/hooks';

type Term = { ko: string; en: string; def: string; conceptId: string; conceptTitle: string; isConcept: boolean };

/** Instant filter over concept titles and glossary terms (Korean and English). */
export default function Glossary({ terms, base }: { terms: Term[]; base: string }) {
  const [q, setQ] = useState('');
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return terms
      .filter((t) => t.ko.toLowerCase().includes(s) || t.en.toLowerCase().includes(s) || t.def.toLowerCase().includes(s))
      .sort((a, b) => Number(b.isConcept) - Number(a.isConcept))
      .slice(0, 30);
  }, [q]);
  return (
    <div>
      <input type="search" placeholder="용어나 개념 검색 (예: 서브넷, IAM role)" value={q} aria-label="검색"
        onInput={(e) => setQ((e.target as HTMLInputElement).value)} />
      {q && (
        <ul class="list" aria-live="polite">
          {hits.length === 0 && <li class="small muted" style="padding:10px 2px">찾는 용어가 없어요.</li>}
          {hits.map((t) => (
            <li>
              <a href={`${base}concepts/${t.conceptId}/`}>
                <strong>{t.ko}</strong> <span class="muted small">({t.en})</span>
                {t.isConcept && <span class="chip plain">개념</span>}
                <br /><span class="small">{t.def}</span>
                {!t.isConcept && <span class="small muted"> · {t.conceptTitle}</span>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
