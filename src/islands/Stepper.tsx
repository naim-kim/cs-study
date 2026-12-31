import { useState } from 'preact/hooks';

export type Step = { active: string[]; title: string; text: string; msg?: string };
type Props = { nodes: { id: string; label: string }[]; steps: Step[]; label?: string };

/** Tap-through process diagram: one step at a time, no autoplay. */
export default function Stepper({ nodes, steps, label = '단계별로 보기' }: Props) {
  const [i, setI] = useState(0);
  const s = steps[i];
  return (
    <div class="stepper" role="group" aria-label={label}>
      <div class="row small muted">
        <strong>{label}</strong>
        <span style="margin-left:auto">{i + 1} / {steps.length}</span>
      </div>
      <div class="nodes">
        {nodes.map((n) => (
          <span class={`node ${s.active.includes(n.id) ? 'on' : ''}`}>{n.label}</span>
        ))}
      </div>
      <div class="caption" aria-live="polite">
        <strong>{s.title}</strong>
        {s.msg && <div class="msg">{s.msg}</div>}
        <div>{s.text}</div>
      </div>
      <div class="row" style="margin-top:8px">
        <button class="btn" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>← 이전</button>
        <button class="btn primary" style="flex:1" onClick={() => setI(Math.min(steps.length - 1, i + 1))} disabled={i === steps.length - 1}>
          다음 →
        </button>
      </div>
    </div>
  );
}
