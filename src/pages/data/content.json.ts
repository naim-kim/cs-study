import type { APIRoute } from 'astro';
import { loadAll } from '../../lib/content';
import syllabus from '../../data/syllabus.json';
import { GOALS } from '../../lib/goals';

// One JSON file shared by the review, quiz and dashboard islands.
export const GET: APIRoute = async () => {
  const { units, questions, index } = await loadAll();
  // Syllabus concepts plus any written page tagged with the goal (primers, extra tags), each counted once.
  const planned = Object.fromEntries(
    GOALS.map((g) => [g, new Set([...syllabus, ...index].filter((c) => (c.goals as string[]).includes(g)).map((c) => c.id)).size]),
  );
  return new Response(JSON.stringify({ units, questions, index, planned }));
};
