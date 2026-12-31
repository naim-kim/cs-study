import { useState } from 'preact/hooks';
import { blockSize, awsUsable, networkAddress, contains, subnetCount, maskString, intToIp } from '../../lib/cidr';
import { load, save } from '../../lib/progress';

type Q = { text: string; answer: string; explain: string; choices?: string[] };
const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const fmt = (n: number) => n.toLocaleString('en-US');

function randomPrivateIp(): string {
  const kind = rnd(0, 2);
  if (kind === 0) return `10.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(1, 254)}`;
  if (kind === 1) return `172.${rnd(16, 31)}.${rnd(0, 255)}.${rnd(1, 254)}`;
  return `192.168.${rnd(0, 255)}.${rnd(1, 254)}`;
}

const MAKERS: Record<number, () => Q> = {
  1: () => {
    const p = rnd(16, 30);
    return { text: `/${p} 블록에는 IP 주소가 몇 개 있을까요?`, answer: fmt(blockSize(p)), explain: `2^(32−${p}) = 2^${32 - p} = ${fmt(blockSize(p))}개. 서브넷 마스크는 ${maskString(p)}.` };
  },
  2: () => {
    const p = rnd(16, 28);
    return {
      text: `AWS VPC에서 /${p} 서브넷을 만들면, 인스턴스에 쓸 수 있는 IP는 몇 개일까요?`,
      answer: fmt(awsUsable(p)),
      explain: `전체 ${fmt(blockSize(p))}개 − AWS 예약 5개(앞 4개 + 마지막 1개) = ${fmt(awsUsable(p))}개.`,
    };
  },
  3: () => {
    const p = pick([16, 20, 22, 24, 26, 27, 28]);
    const ip = randomPrivateIp();
    const net = networkAddress(ip, p);
    return { text: `${ip}/${p} 가 속한 네트워크 주소는?`, answer: net, explain: `마스크 ${maskString(p)} 로 AND 하면 ${net}. 블록 크기 ${fmt(blockSize(p))}의 배수로 내림한 값이에요.` };
  },
  4: () => {
    const p = pick([20, 22, 24, 26]);
    const ip = randomPrivateIp();
    const net = networkAddress(ip, p);
    const inside = Math.random() < 0.5;
    const base = inside ? ip : intToIp((Number(net.split('.').reduce((a, o) => a * 256 + Number(o), 0)) + blockSize(p) + rnd(0, 200)) >>> 0);
    const ok = contains(`${net}/${p}`, base);
    return { text: `${base} 는 ${net}/${p} 안에 있을까요?`, answer: ok ? '예' : '아니오', choices: ['예', '아니오'], explain: `${net}/${p} 의 범위는 ${net} 부터 크기 ${fmt(blockSize(p))}개. ${ok ? '범위 안이에요.' : '범위를 벗어나요.'}` };
  },
  5: () => {
    const big = pick([16, 18, 20, 22]);
    const small = big + rnd(2, 8);
    return { text: `/${big} 블록을 /${small} 서브넷으로 나누면 몇 개가 나올까요?`, answer: fmt(subnetCount(big, small)), explain: `2^(${small}−${big}) = ${fmt(subnetCount(big, small))}개.` };
  },
};

const LEVELS = [
  { lv: 1, name: '블록 크기', makers: [1] },
  { lv: 2, name: 'AWS 사용 가능 IP', makers: [1, 2] },
  { lv: 3, name: '네트워크 주소·포함 여부', makers: [3, 4] },
  { lv: 4, name: '모두 섞기', makers: [1, 2, 3, 4, 5] },
];
const ROUND = 10;

export default function CidrGame() {
  const [level, setLevel] = useState<number | null>(null);
  const [q, setQ] = useState<Q | null>(null);
  const [n, setN] = useState(0);
  const [score, setScore] = useState(0);
  const [given, setGiven] = useState('');
  const [checked, setChecked] = useState(false);

  const next = (lv = level!) => {
    setQ(MAKERS[pick(LEVELS[lv - 1].makers)]());
    setGiven('');
    setChecked(false);
  };
  const start = (lv: number) => {
    setLevel(lv);
    setN(0);
    setScore(0);
    next(lv);
  };
  const normal = (s: string) => s.replace(/[,\s]/g, '');
  const correct = q && normal(given) === normal(q.answer);

  async function submit(v = given) {
    setGiven(v);
    setChecked(true);
    const ok = normal(v) === normal(q!.answer);
    const s = score + (ok ? 1 : 0);
    setScore(s);
    if (n + 1 === ROUND) {
      const doc = await load();
      const list = doc.gameScores.cidr ?? [];
      await save({ ...doc, gameScores: { ...doc.gameScores, cidr: [...list, { at: new Date().toISOString(), score: s, total: ROUND }] } });
    }
  }

  if (level === null || n >= ROUND)
    return (
      <div>
        {level !== null && (
          <div class="panel"><strong>{score} / {ROUND}</strong> {score >= 8 ? '· 서브넷 감각이 생겼어요!' : '· 해설을 떠올리며 한 판 더 해 볼까요?'}</div>
        )}
        <p class="small muted">한 판에 {ROUND}문제. 종이에 2진수로 써 가며 풀어도 좋아요.</p>
        {LEVELS.map((l) => (
          <button class="choice" onClick={() => start(l.lv)}>
            <strong>Lv.{l.lv}</strong> {l.name}
          </button>
        ))}
      </div>
    );

  return (
    <div>
      <div class="row small muted"><span>Lv.{level} · {n + 1}/{ROUND}</span><span style="margin-left:auto">점수 {score}</span></div>
      <div class="panel">
        <p style="font-weight:600;font-size:1.1rem">{q!.text}</p>
        {q!.choices ? (
          q!.choices.map((c) => (
            <button class={`choice ${checked ? (c === q!.answer ? 'right' : c === given ? 'wrong' : '') : ''}`} disabled={checked} onClick={() => submit(c)}>{c}</button>
          ))
        ) : (
          <input type="text" inputMode={q!.text.includes('네트워크 주소') ? 'decimal' : 'numeric'} value={given} disabled={checked} aria-label="답"
            onInput={(e) => setGiven((e.target as HTMLInputElement).value)} onKeyDown={(e) => { if (e.key === 'Enter' && !checked && given) submit(); }} />
        )}
        {checked && (
          <div style="margin-top:8px">
            <p class={correct ? 'ok' : 'bad'} style="margin:0"><strong>{correct ? '정답!' : `정답은 ${q!.answer}`}</strong></p>
            <p class="small">{q!.explain}</p>
          </div>
        )}
      </div>
      <div class="rate">
        {!checked ? (
          !q!.choices && <button class="btn primary block" style="min-height:56px" disabled={!given} onClick={() => submit()}>확인</button>
        ) : (
          <button class="btn primary block" style="min-height:56px" onClick={() => { setN(n + 1); if (n + 1 < ROUND) next(); }}>{n + 1 < ROUND ? '다음' : '결과'}</button>
        )}
      </div>
    </div>
  );
}
