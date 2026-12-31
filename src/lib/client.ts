// Browser-side access to the shared content JSON.
import type { Unit } from './units';
import type { ConceptIndex } from './stats';
import type { Goal } from './goals';

export type QuestionData = {
  qid: string;
  id: string;
  conceptId: string;
  conceptTitle: string;
  goals: Goal[];
  type: 'mcq' | 'multi' | 'short' | 'order';
  stem: string;
  choices?: string[];
  answer?: number | number[] | string[];
  explanation: string;
  difficulty: 1 | 2 | 3;
};

export type ContentData = { units: Unit[]; questions: QuestionData[]; index: ConceptIndex; planned: Partial<Record<Goal, number>> };

let p: Promise<ContentData> | null = null;
export function loadContent(base: string): Promise<ContentData> {
  if (!p) p = fetch(`${base}data/content.json`).then((r) => r.json());
  return p;
}

export function shuffle<T>(a: T[]): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
}

/** Normalise a typed short answer for comparison: lowercase, no spaces or punctuation. */
export function normalise(s: string): string {
  return s.toLowerCase().normalize('NFKC').replace(/[\s.,·()\-_'"`]/g, '');
}

export function param(name: string): string | null {
  return new URLSearchParams(location.search).get(name);
}
