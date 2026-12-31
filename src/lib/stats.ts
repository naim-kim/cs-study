// Mastery, goal progress and study-week numbers, all derived from the progress doc.
import type { Goal } from './goals';
import { GOALS } from './goals';
import type { ProgressDoc } from './progress';
import { recallAt } from './srs';
import { kstDay, weekStart, addDays, daysBetween } from './dates';

export type ConceptIndex = Array<{
  id: string;
  title: string;
  goals: Goal[];
  module: string;
  unitIds: string[];
  questionIds: string[];
}>;

/** Days from now to look ahead when scoring mastery: up to 30 days, or less if the exam is sooner. */
export function horizonDays(doc: ProgressDoc, goal: Goal = 'saa', now = new Date()): number {
  const exam = doc.settings.examDates[goal];
  if (!exam) return 30;
  return Math.max(1, Math.min(30, daysBetween(kstDay(now), exam)));
}

/** Latest answer per question: 1 if correct, 0 if not. */
export function latestQuizResults(doc: ProgressDoc): Map<string, boolean> {
  const m = new Map<string, boolean>();
  for (const a of doc.quizAttempts) for (const it of a.items) m.set(it.questionId, it.correct);
  return m;
}

/** Distinct KST days on which the unit was recalled correctly (grade ≥ Good). */
export function goodDays(doc: ProgressDoc): Map<string, Set<string>> {
  const m = new Map<string, Set<string>>();
  for (const r of doc.reviewLog) {
    if (r.grade < 3) continue;
    if (!m.has(r.unitId)) m.set(r.unitId, new Set());
    m.get(r.unitId)!.add(kstDay(r.reviewTime));
  }
  return m;
}

export type ConceptMastery = { id: string; mastery: number; recall: number; quiz: number | null; solid: boolean; started: boolean };

/**
 * Concept mastery (0–1) = 0.75 × mean card recall at the horizon + 0.25 × share of its quiz questions
 * whose latest answer was right (cards only if the concept has no answered question).
 * "Solid" = mastery ≥ 0.8 and every card recalled correctly on 3+ separate days (successive relearning).
 */
export async function conceptMastery(doc: ProgressDoc, index: ConceptIndex, now = new Date()): Promise<Map<string, ConceptMastery>> {
  const quiz = latestQuizResults(doc);
  const days = goodDays(doc);
  const h = horizonDays(doc, 'saa', now);
  const out = new Map<string, ConceptMastery>();
  for (const c of index) {
    let sum = 0;
    for (const u of c.unitIds) sum += await recallAt(doc, u, h, now);
    const recall = c.unitIds.length ? sum / c.unitIds.length : 0;
    const answered = c.questionIds.filter((q) => quiz.has(q));
    const quizScore = answered.length ? c.questionIds.filter((q) => quiz.get(q)).length / c.questionIds.length : null;
    const mastery = quizScore === null ? recall : 0.75 * recall + 0.25 * quizScore;
    const solid = mastery >= 0.8 && c.unitIds.every((u) => (days.get(u)?.size ?? 0) >= 3);
    const started = c.unitIds.some((u) => doc.cards[u]) || answered.length > 0;
    out.set(c.id, { id: c.id, mastery, recall, quiz: quizScore, solid, started });
  }
  return out;
}

/**
 * Goal progress = sum of concept mastery over the goal's concepts ÷ the goal's planned concept count
 * (the syllabus count when known, so unwritten topics count as 0).
 */
export function goalProgress(
  index: ConceptIndex,
  mastery: Map<string, ConceptMastery>,
  plannedCounts: Partial<Record<Goal, number>>,
): Record<Goal, { pct: number; written: number; planned: number }> {
  const out = {} as Record<Goal, { pct: number; written: number; planned: number }>;
  for (const g of GOALS) {
    const cs = index.filter((c) => c.goals.includes(g));
    const planned = Math.max(cs.length, plannedCounts[g] ?? 0);
    const sum = cs.reduce((a, c) => a + (mastery.get(c.id)?.mastery ?? 0), 0);
    out[g] = { pct: planned ? (100 * sum) / planned : 0, written: cs.length, planned };
  }
  return out;
}

/** KST days with any study (card review or quiz answer). */
export function studyDays(doc: ProgressDoc): Set<string> {
  const s = new Set<string>();
  for (const r of doc.reviewLog) s.add(kstDay(r.reviewTime));
  for (const a of doc.quizAttempts) if (a.items.length) s.add(kstDay(a.startedAt));
  for (const list of Object.values(doc.gameScores)) for (const g of list) s.add(kstDay(g.at));
  return s;
}

/** Day minimum: 10 card reviews or 5 quiz answers that day (KST). */
export function minimumDone(doc: ProgressDoc, day: string): { reviews: number; answers: number; done: boolean } {
  const reviews = doc.reviewLog.filter((r) => kstDay(r.reviewTime) === day).length;
  const answers = doc.quizAttempts.filter((a) => kstDay(a.startedAt) === day).reduce((n, a) => n + a.items.length, 0);
  return { reviews, answers, done: reviews >= 10 || answers >= 5 };
}

/** This week's days (Mon–Sun) and the count of consecutive past weeks that met the weekly target. */
export function weekSummary(doc: ProgressDoc, now = new Date()) {
  const days = studyDays(doc);
  const today = kstDay(now);
  const mon = weekStart(today);
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(mon, i);
    return { day: d, studied: days.has(d), isToday: d === today, future: d > today };
  });
  const target = doc.settings.weeklyTarget;
  let streakWeeks = 0;
  for (let w = 1; w < 520; w++) {
    const start = addDays(mon, -7 * w);
    let n = 0;
    for (let i = 0; i < 7; i++) if (days.has(addDays(start, i))) n++;
    if (n >= target) streakWeeks++;
    else break;
  }
  const thisWeek = week.filter((d) => d.studied).length;
  if (thisWeek >= target) streakWeeks++;
  return { week, thisWeek, target, streakWeeks, totalDays: days.size };
}
