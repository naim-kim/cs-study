// Cross-file content rules that the Zod schemas can't express.
// Run: npx tsx scripts/check-content.ts
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'yaml';

const ROOT = 'src/content/concepts';
const errors: string[] = [];
const warnings: string[] = [];
const ids = new Map<string, string>();
const unitIds = new Set<string>();

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const indexFiles = walk(ROOT).filter((f) => f.endsWith('index.mdx'));
for (const file of indexFiles) {
  const dir = file.replace(/[\\/]index\.mdx$/, '');
  const folder = dir.split(/[\\/]/).at(-1)!;
  const rel = relative('.', dir);
  const text = readFileSync(file, 'utf8');
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) { errors.push(`${rel}: no frontmatter`); continue; }
  const data = parse(fm[1]);
  const body = text.slice(fm[0].length);
  if (data.id !== folder) errors.push(`${rel}: id "${data.id}" must equal folder name "${folder}"`);
  if (ids.has(data.id)) errors.push(`${rel}: duplicate id "${data.id}" (also ${ids.get(data.id)})`);
  ids.set(data.id, rel);

  // Diagram first: a mermaid block, a Stepper or a figure must appear before the first "## " heading.
  const firstH2 = body.search(/^## /m);
  const head = firstH2 === -1 ? body : body.slice(0, firstH2);
  if (!/```mermaid|<Stepper|<figure|<svg/.test(head)) errors.push(`${rel}: needs a diagram (mermaid, Stepper or figure) before the first "## " section`);
  if (!/<Box kind="under"/.test(body)) errors.push(`${rel}: needs a "CS under the hood" box (<Box kind="under">)`);
  if (!/<Box kind="trap"/.test(body)) errors.push(`${rel}: needs at least one exam-trap box (<Box kind="trap" goal=…>)`);
  for (const g of data.goals ?? []) {
    if (g === 'coding') continue;
    if (!new RegExp(`<Box kind="trap" goal="${g}"`).test(body)) warnings.push(`${rel}: no trap box for goal "${g}"`);
  }
  if (!Array.isArray(data.sources) || data.sources.length < 2) errors.push(`${rel}: needs 2+ sources`);

  const cardsFile = join(dir, 'cards.yaml');
  const qFile = join(dir, 'questions.yaml');
  if (!existsSync(cardsFile)) errors.push(`${rel}: missing cards.yaml`);
  else {
    const cards = parse(readFileSync(cardsFile, 'utf8'))?.cards ?? [];
    const seen = new Set<string>();
    for (const c of cards) {
      if (seen.has(c.id)) errors.push(`${rel}/cards.yaml: duplicate card id "${c.id}"`);
      seen.add(c.id);
      unitIds.add(`${data.id}/${c.id}`);
    }
    if (cards.length < 4) errors.push(`${rel}/cards.yaml: needs 4+ cards (has ${cards.length})`);
  }
  if (!existsSync(qFile)) errors.push(`${rel}: missing questions.yaml`);
  else {
    const qs = parse(readFileSync(qFile, 'utf8'))?.questions ?? [];
    const seen = new Set<string>();
    for (const q of qs) {
      if (seen.has(q.id)) errors.push(`${rel}/questions.yaml: duplicate question id "${q.id}"`);
      seen.add(q.id);
      if ((q.type === 'mcq') && (q.answer < 0 || q.answer >= (q.choices?.length ?? 0))) errors.push(`${rel}/questions.yaml: ${q.id} answer index out of range`);
      if (q.type === 'multi' && q.answer.some((a: number) => a < 0 || a >= q.choices.length)) errors.push(`${rel}/questions.yaml: ${q.id} answer index out of range`);
    }
    const recall = qs.filter((q: any) => q.type === 'short').length;
    if (recall < 5) errors.push(`${rel}/questions.yaml: needs 5+ recall questions (type: short), has ${recall}`);
    if (qs.filter((q: any) => q.type !== 'short').length < 3) errors.push(`${rel}/questions.yaml: needs 3+ quiz questions (mcq/multi/order)`);
  }
}

// Retired ids: unit ids removed on purpose. Any id listed here must not come back.
const retiredFile = 'src/content/retired.yaml';
if (existsSync(retiredFile)) {
  const retired: string[] = parse(readFileSync(retiredFile, 'utf8'))?.units ?? [];
  for (const r of retired) if (unitIds.has(r)) errors.push(`retired unit id reused: ${r}`);
}

for (const w of warnings) console.warn(`warn  ${w}`);
for (const e of errors) console.error(`error ${e}`);
console.log(`${indexFiles.length} concepts checked: ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
