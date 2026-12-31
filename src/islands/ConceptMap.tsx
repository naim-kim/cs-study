import { useEffect, useRef, useState } from 'preact/hooks';

type Props = { nodes: { id: string; label: string; module: string }[]; edges: { from: string; to: string }[]; base: string };

/** Prerequisite graph drawn with Mermaid, loaded only on this page. */
export default function ConceptMap({ nodes, edges, base }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    const safe = (s: string) => s.replace(/"/g, "'");
    const key = (id: string) => id.replace(/-/g, '_');
    const modules = [...new Set(nodes.map((n) => n.module))];
    const lines = ['flowchart LR'];
    modules.forEach((m, i) => {
      lines.push(`  subgraph M${i}["${safe(m)}"]`);
      for (const n of nodes.filter((x) => x.module === m)) lines.push(`    ${key(n.id)}["${safe(n.label)}"]`);
      lines.push('  end');
    });
    for (const e of edges) lines.push(`  ${key(e.from)} --> ${key(e.to)}`);
    for (const n of nodes) lines.push(`  click ${key(n.id)} "${base}concepts/${n.id}/"`);
    const dark = matchMedia('(prefers-color-scheme: dark)').matches;
    import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default', securityLevel: 'loose' });
        const { svg } = await mermaid.render('concept-map', lines.join('\n'));
        if (ref.current) ref.current.innerHTML = svg;
      })
      .catch((e) => setErr(String(e)));
  }, []);
  return (
    <div>
      <div ref={ref} style="overflow-x:auto" aria-label="개념 지도 그림"><p class="muted">지도를 그리는 중…</p></div>
      {err && <p class="small bad">지도를 그리지 못했어요: {err}</p>}
    </div>
  );
}
