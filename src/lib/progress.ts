// Local progress: one versioned document in IndexedDB (idb-keyval). Export/import as JSON.
import { get, set } from 'idb-keyval';

export const SCHEMA_VERSION = 1;
const KEY = 'cs-study-progress';

export type StoredCard = Record<string, unknown> & { dueAt: string; lastReviewAt: string | null; state: number };

export type ReviewEntry = {
  id: string;
  unitId: string;
  grade: 1 | 2 | 3 | 4;
  reviewTime: string;
  deviceId: string;
};

export type QuizItem = { questionId: string; given: unknown; correct: boolean; ms: number };
export type QuizAttempt = {
  id: string;
  mode: 'quiz' | 'mock';
  goal?: string;
  conceptId?: string;
  startedAt: string;
  finishedAt?: string;
  items: QuizItem[];
};

export type ProgressDoc = {
  schemaVersion: number;
  deviceId: string;
  cards: Record<string, { fsrs: StoredCard; updatedAt: string; suspended?: boolean }>;
  reviewLog: ReviewEntry[];
  quizAttempts: QuizAttempt[];
  gameScores: Record<string, Array<{ at: string; score: number; total: number }>>;
  settings: { desiredRetention: number; newPerDay: number; weeklyTarget: number; examDates: Record<string, string> };
  lastBackupAt?: string;
};

export function uuid(): string {
  return crypto.randomUUID();
}

export function emptyDoc(): ProgressDoc {
  return {
    schemaVersion: SCHEMA_VERSION,
    deviceId: uuid(),
    cards: {},
    reviewLog: [],
    quizAttempts: [],
    gameScores: {},
    settings: { desiredRetention: 0.9, newPerDay: 10, weeklyTarget: 3, examDates: { saa: '2027-03-20' } },
  };
}

// Ordered migrations: index i upgrades a doc from version i+1 to i+2.
const MIGRATIONS: Array<(d: any) => any> = [];

export function migrate(doc: any): ProgressDoc {
  if (!doc || typeof doc !== 'object' || typeof doc.schemaVersion !== 'number') throw new Error('진행 파일 형식이 아니에요.');
  if (doc.schemaVersion > SCHEMA_VERSION) throw new Error('더 새 버전에서 만든 파일이에요. 페이지를 새로고침해 주세요.');
  let d = doc;
  while (d.schemaVersion < SCHEMA_VERSION) {
    d = MIGRATIONS[d.schemaVersion - 1](d);
  }
  const fresh = emptyDoc();
  return {
    ...fresh,
    ...d,
    settings: { ...fresh.settings, ...(d.settings ?? {}) },
    cards: d.cards ?? {},
    reviewLog: d.reviewLog ?? [],
    quizAttempts: d.quizAttempts ?? [],
    gameScores: d.gameScores ?? {},
  };
}

let cache: ProgressDoc | null = null;

export async function load(): Promise<ProgressDoc> {
  if (cache) return cache;
  const raw = await get(KEY);
  cache = raw ? migrate(raw) : emptyDoc();
  if (!raw) await set(KEY, cache);
  return cache;
}

export async function save(doc: ProgressDoc): Promise<void> {
  cache = doc;
  await set(KEY, doc);
  if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
}

/** Merge two docs: logs and attempts by id (union), cards by newer updatedAt, scores by union. */
export function merge(a: ProgressDoc, b: ProgressDoc): ProgressDoc {
  const byId = <T extends { id: string }>(x: T[], y: T[]) => {
    const m = new Map<string, T>();
    for (const i of [...x, ...y]) m.set(i.id, i);
    return [...m.values()];
  };
  const cards = { ...a.cards };
  for (const [k, v] of Object.entries(b.cards)) {
    if (!cards[k] || cards[k].updatedAt < v.updatedAt) cards[k] = v;
  }
  const gameScores: ProgressDoc['gameScores'] = { ...a.gameScores };
  for (const [g, list] of Object.entries(b.gameScores)) {
    const seen = new Set((gameScores[g] ?? []).map((s) => s.at));
    gameScores[g] = [...(gameScores[g] ?? []), ...list.filter((s) => !seen.has(s.at))];
  }
  return {
    ...a,
    cards,
    reviewLog: byId(a.reviewLog, b.reviewLog).sort((x, y) => x.reviewTime.localeCompare(y.reviewTime)),
    quizAttempts: byId(a.quizAttempts, b.quizAttempts).sort((x, y) => x.startedAt.localeCompare(y.startedAt)),
    gameScores,
  };
}

export function exportJson(doc: ProgressDoc): string {
  return JSON.stringify({ app: 'cs-study', exportedAt: new Date().toISOString(), ...doc }, null, 1);
}

export function parseImport(text: string): ProgressDoc {
  const raw = JSON.parse(text);
  if (raw.app !== 'cs-study') throw new Error('cs-study 진행 파일이 아니에요.');
  delete raw.app;
  delete raw.exportedAt;
  return migrate(raw);
}
