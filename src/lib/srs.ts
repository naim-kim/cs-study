// FSRS scheduling with ts-fsrs v6 (DefaultScheduler, FSRS-7 model).
import { DefaultScheduler, Rating, State } from 'ts-fsrs';
import type { ProgressDoc, StoredCard } from './progress';
import { uuid } from './progress';

export { Rating, State };
export type Grade = 1 | 2 | 3 | 4;

type Sched = Awaited<ReturnType<typeof DefaultScheduler>>;
let sched: Sched | null = null;
let schedRetention = 0;

export async function scheduler(desiredRetention = 0.9): Promise<Sched> {
  if (!sched || schedRetention !== desiredRetention) {
    sched = await DefaultScheduler({ desiredRetention, enableFuzz: true, maximumInterval: 365 });
    schedRetention = desiredRetention;
  }
  return sched;
}

/** Stored JSON → ts-fsrs card (dates back to Date objects). */
export function toCard(s: StoredCard): any {
  return { ...s, dueAt: new Date(s.dueAt), lastReviewAt: s.lastReviewAt ? new Date(s.lastReviewAt) : null };
}

export function fromCard(c: any): StoredCard {
  return JSON.parse(JSON.stringify(c));
}

export async function review(doc: ProgressDoc, unitId: string, grade: Grade, now = new Date()): Promise<ProgressDoc> {
  const s = await scheduler(doc.settings.desiredRetention);
  const existing = doc.cards[unitId];
  const card = existing ? toCard(existing.fsrs) : s.newCard({ now, cardId: unitId });
  const result = s.review({ card, grade, now });
  return {
    ...doc,
    cards: { ...doc.cards, [unitId]: { fsrs: fromCard(result.card), updatedAt: now.toISOString() } },
    reviewLog: [...doc.reviewLog, { id: uuid(), unitId, grade, reviewTime: now.toISOString(), deviceId: doc.deviceId }],
  };
}

/** Next due time label for each grade, for the rating buttons. */
export async function previewLabels(doc: ProgressDoc, unitId: string, now = new Date()): Promise<Record<Grade, string>> {
  const s = await scheduler(doc.settings.desiredRetention);
  const existing = doc.cards[unitId];
  const card = existing ? toCard(existing.fsrs) : s.newCard({ now, cardId: unitId });
  const out = {} as Record<Grade, string>;
  for (const p of s.preview({ card, now })) out[p.grade as Grade] = humanInterval(p.card.dueAt.getTime() - now.getTime());
  return out;
}

export function humanInterval(ms: number): string {
  const min = ms / 60000;
  if (min < 60) return `${Math.max(1, Math.round(min))}분`;
  const h = min / 60;
  if (h < 24) return `${Math.round(h)}시간`;
  const d = h / 24;
  if (d < 30) return `${Math.round(d)}일`;
  return `${Math.round(d / 30)}달`;
}

export function isDue(doc: ProgressDoc, unitId: string, now = new Date()): boolean {
  const c = doc.cards[unitId];
  return !!c && !c.suspended && new Date(c.fsrs.dueAt) <= now;
}

/**
 * Recall probability of a unit `horizonDays` from now (0 for units never reviewed).
 * Mastery = expected recall at the exam horizon, not at the next review.
 */
export async function recallAt(doc: ProgressDoc, unitId: string, horizonDays: number, now = new Date()): Promise<number> {
  const c = doc.cards[unitId];
  if (!c || c.fsrs.state === State.New || !c.fsrs.lastReviewAt) return 0;
  const s = await scheduler(doc.settings.desiredRetention);
  const card = toCard(c.fsrs);
  const at = new Date(now.getTime() + horizonDays * 864e5);
  const elapsed = Math.max(0, s.chrono.difference(card.lastReviewAt, at));
  return s.model.forgettingCurve(card, elapsed);
}
