// Build-time content index (server only).
import { getCollection, type CollectionEntry } from 'astro:content';
import { expandCard, type Unit } from './units';
import { MODULES } from './goals';
import type { Goal } from './goals';
import type { ConceptIndex } from './stats';

export type Question = CollectionEntry<'questions'>['data']['questions'][number] & { qid: string; conceptId: string; conceptTitle: string; goals: Goal[] };

export async function loadAll() {
  const concepts = (await getCollection('concepts')).sort(
    (a, b) => (MODULES[a.data.module]?.order ?? 99) - (MODULES[b.data.module]?.order ?? 99) || a.data.order - b.data.order,
  );
  const cardFiles = new Map((await getCollection('cards')).map((c) => [c.id, c.data.cards]));
  const qFiles = new Map((await getCollection('questions')).map((q) => [q.id, q.data.questions]));
  const units: Unit[] = [];
  const questions: Question[] = [];
  const index: ConceptIndex = [];
  for (const c of concepts) {
    const meta = { id: c.id, title: c.data.title.ko, goals: c.data.goals as Goal[] };
    const cu = (cardFiles.get(c.id) ?? []).flatMap((card) => expandCard(card as any, meta));
    const cq = (qFiles.get(c.id) ?? []).map((q) => ({
      ...q,
      qid: `${c.id}/${q.id}`,
      conceptId: c.id,
      conceptTitle: c.data.title.ko,
      goals: (q.goals ?? c.data.goals) as Goal[],
    }));
    units.push(...cu);
    questions.push(...cq);
    index.push({ id: c.id, title: c.data.title.ko, goals: meta.goals, module: c.data.module, unitIds: cu.map((u) => u.unitId), questionIds: cq.map((q) => q.qid) });
  }
  return { concepts, units, questions, index, cardFiles, qFiles };
}
