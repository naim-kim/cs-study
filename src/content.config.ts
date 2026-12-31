import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Exam goals. Keep in step with src/lib/goals.ts.
export const Goal = z.enum(['saa', 'jcg', 'sqld', 'interview', 'coding']);
const Id = z.coerce.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'kebab-case id');
const base = './src/content/concepts';

// strictObject: an unquoted comma in a YAML flow map creates a stray key; reject it instead of silently truncating.
const source = z.strictObject({
  title: z.string().min(1),
  url: z.url(),
  accessed: z.coerce.date(),
});

const term = z.strictObject({
  ko: z.string().min(1),
  en: z.string().min(1),
  def: z.string().min(1),
});

const concepts = defineCollection({
  loader: glob({ pattern: '**/index.mdx', base, generateId: ({ entry }) => entry.split('/').at(-2)! }),
  schema: z
    .object({
      id: Id,
      title: z.strictObject({ ko: z.string().min(1), en: z.string().min(1) }),
      goals: z.array(Goal).min(1),
      module: z.string(),
      order: z.number(),
      summary: z.string().max(240),
      kind: z.enum(['concept', 'primer']).default('concept'),
      prerequisites: z.array(reference('concepts')).default([]),
      related: z.array(reference('concepts')).default([]),
      terms: z.array(term).default([]),
      sources: z.array(source).min(1),
      updated: z.coerce.date(),
      status: z.enum(['draft', 'checked']),
      checkedBy: z.string().optional(),
      checkedAt: z.coerce.date().optional(),
    })
    .refine((d) => d.status !== 'checked' || (d.checkedBy && d.checkedAt), {
      message: 'status: checked needs checkedBy and checkedAt',
    }),
});

const card = z
  .strictObject({
    id: Id,
    type: z.enum(['basic', 'cloze', 'reverse']).default('basic'),
    front: z.string().min(1),
    back: z.coerce.string().optional(),
    why: z.string().optional(),
    goals: z.array(Goal).optional(),
  })
  .refine((c) => (c.type === 'cloze' ? /\{\{c\d+::/.test(c.front) : !!c.back), {
    message: 'cloze needs {{c1::…}} in front; other types need back',
  });

const cards = defineCollection({
  loader: glob({ pattern: '**/cards.yaml', base, generateId: ({ entry }) => entry.split('/').at(-2)! }),
  schema: z.object({ cards: z.array(card).min(1) }),
});

const qBase = {
  id: Id,
  stem: z.string().min(1),
  explanation: z.string().min(1),
  goals: z.array(Goal).optional(),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(2),
  recall: z.boolean().default(false),
};

const question = z.discriminatedUnion('type', [
  z.strictObject({ ...qBase, type: z.literal('mcq'), choices: z.array(z.coerce.string()).min(2), answer: z.number().int().min(0) }),
  z.strictObject({ ...qBase, type: z.literal('multi'), choices: z.array(z.coerce.string()).min(2), answer: z.array(z.number().int().min(0)).min(2) }),
  z.strictObject({ ...qBase, type: z.literal('short'), answer: z.array(z.coerce.string()).min(1) }),
  z.strictObject({ ...qBase, type: z.literal('order'), choices: z.array(z.coerce.string()).min(2) }),
]);

const questions = defineCollection({
  loader: glob({ pattern: '**/questions.yaml', base, generateId: ({ entry }) => entry.split('/').at(-2)! }),
  schema: z.object({ questions: z.array(question).min(1) }),
});

export const collections = { concepts, cards, questions };
