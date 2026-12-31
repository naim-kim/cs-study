// A card in content becomes one or more review units. Unit ids are stable: `${conceptId}/${cardId}`
// plus `:rev` for the reverse side and `:cN` for each cloze deletion.
import type { Goal } from './goals';

export type CardDef = {
  id: string;
  type: 'basic' | 'cloze' | 'reverse';
  front: string;
  back?: string;
  why?: string;
  goals?: Goal[];
};

export type Unit = {
  unitId: string;
  conceptId: string;
  conceptTitle: string;
  goals: Goal[];
  prompt: string;
  answer: string;
  why?: string;
};

const CLOZE = /\{\{c(\d+)::(.+?)(?:::(.+?))?\}\}/g;

export function clozeNumbers(text: string): number[] {
  const nums = new Set<number>();
  for (const m of text.matchAll(CLOZE)) nums.add(Number(m[1]));
  return [...nums].sort((a, b) => a - b);
}

/** Hide deletion n as [...] (or [hint]); show the others as plain text. */
export function renderCloze(text: string, n: number): { prompt: string; answer: string } {
  const answers: string[] = [];
  const prompt = text.replace(CLOZE, (_all, num, body, hint) => {
    if (Number(num) === n) {
      answers.push(body);
      return hint ? `[${hint}]` : '[...]';
    }
    return body;
  });
  return { prompt, answer: answers.join(', ') };
}

export function expandCard(
  card: CardDef,
  concept: { id: string; title: string; goals: Goal[] },
): Unit[] {
  const goals = card.goals ?? concept.goals;
  const base = { conceptId: concept.id, conceptTitle: concept.title, goals, why: card.why };
  const id = `${concept.id}/${card.id}`;
  if (card.type === 'cloze') {
    return clozeNumbers(card.front).map((n) => ({ ...base, unitId: `${id}:c${n}`, ...renderCloze(card.front, n) }));
  }
  const units: Unit[] = [{ ...base, unitId: id, prompt: card.front, answer: card.back ?? '' }];
  if (card.type === 'reverse') units.push({ ...base, unitId: `${id}:rev`, prompt: card.back ?? '', answer: card.front });
  return units;
}
