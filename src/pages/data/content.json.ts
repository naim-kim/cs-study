import type { APIRoute } from 'astro';
import { loadAll } from '../../lib/content';
import syllabus from '../../data/syllabus.json';
import { GOALS } from '../../lib/goals';

// One JSON file shared by the review, quiz and dashboard islands.
export const GET: APIRoute = async () => {
  const { units, questions, index } = await loadAll();
  const planned = Object.fromEntries(GOALS.map((g) => [g, syllabus.filter((s) => s.goals.includes(g)).length]));
  return new Response(JSON.stringify({ units, questions, index, planned }));
};
