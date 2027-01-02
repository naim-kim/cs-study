// Cross-file content rules that the Zod schemas can't express.
// Run: npx tsx scripts/check-content.ts
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'yaml';

const ROOT = 'src/content/concepts';
const errors: string[] = [];
const warnings: string[] = [];
const ids = new Map<string, string>();

// Unquoted commas or colons inside a YAML flow map ({ a: x, y }) create stray keys and silently cut text.
const ALLOWED: Record<string, string[]> = {
  title: ['ko', 'en'],
  term: ['ko', 'en', 'def'],
  source: ['title', 'url', 'accessed'],
  card: ['id', 'type', 'front', 'back', 'why', 'goals'],
  question: ['id', 'type', 'stem', 'choices', 'answer', 'explanation', 'goals', 'difficulty', 'recall'],
};
function parseYaml(file: string, text: string): any {
  hashComments(file, text);
  try {
    return parse(text);
  } catch (e) {
    errors.push(`${relative('.', file)}: YAML parse error: ${(e as Error).message.split('\n')[0]}`);
    return null;
  }
}
/** " #" in an unquoted YAML value starts a comment and silently cuts the text. */
function hashComments(file: string, text: string) {
  text.split(/\r?\n/).forEach((line, i) => {
    const m = line.match(/^\s*(?:-\s+)?[A-Za-z]+:\s+([^'"|>{\[\s].*)$/);
    if (m && / #/.test(m[1])) errors.push(`${relative('.', file)}:${i + 1}: unquoted " #" starts a YAML comment; quote the value`);
  });
}
function strayKeys(where: string, kind: string, obj: any) {
  if (!obj || typeof obj !== 'object') return;
  for (const k of Object.keys(obj)) if (!ALLOWED[kind].includes(k)) errors.push(`${where}: stray key "${k}" in ${kind} (quote values that contain ", " or ": ")`);
}
const unitIds = new Set<string>();

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const indexFiles = existsSync(ROOT) ? walk(ROOT).filter((f) => f.endsWith('index.mdx')) : [];
for (const file of indexFiles) {
  const dir = file.replace(/[\\/]index\.mdx$/, '');
  const folder = dir.split(/[\\/]/).at(-1)!;
  const rel = relative('.', dir);
  const text = readFileSync(file, 'utf8');
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) { errors.push(`${rel}: no frontmatter`); continue; }
  const data = parseYaml(file, fm[1]);
  if (!data) continue;
  const body = text.slice(fm[0].length);
  if (data.id !== folder) errors.push(`${rel}: id "${data.id}" must equal folder name "${folder}"`);
  if (ids.has(data.id)) errors.push(`${rel}: duplicate id "${data.id}" (also ${ids.get(data.id)})`);
  ids.set(data.id, rel);

  // Diagram first: a mermaid block, a Stepper or a figure must appear before the first "## " heading.
  const firstH2 = body.search(/^## /m);
  const head = firstH2 === -1 ? body : body.slice(0, firstH2);
  if (!/```mermaid|<Stepper|<figure|<svg/.test(head)) errors.push(`${rel}: needs a diagram (mermaid, Stepper or figure) before the first "## " section`);
  // CommonMark: closing ** right after punctuation and before a letter doesn't close, e.g. **X(Y)**은.
  for (const m of body.matchAll(/\*\*[^*\n]+?[)\]"'.,:]\*\*[\p{L}\p{N}]/gu)) errors.push(`${rel}: bold won't render: "${m[0]}" (write **X**(Y)은)`);
  // Astro exports `url` and `file` from every MDX page, so importing those names breaks the build.
  for (const m of body.matchAll(/^import\s*\{([^}]*)\}/gm)) {
    for (const spec of m[1].split(',')) {
      const local = spec.trim().split(/\s+as\s+/).pop();
      if (local === 'url' || local === 'file') errors.push(`${rel}: import name "${local}" clashes with Astro's own export; use \`import { url as siteUrl }\``);
    }
  }
  // Mermaid ends a statement at ";" (outside quoted labels), which breaks the build: write #59; instead.
  for (const block of body.matchAll(/```mermaid\n([\s\S]*?)```/g)) {
    block[1].split('\n').forEach((line, i) => {
      if (/;/.test(line.replace(/"[^"]*"/g, '').replace(/#\d+;/g, ''))) errors.push(`${rel}: mermaid line ${i + 1} has ";" (ends the statement); write #59; or rephrase: ${line.trim().slice(0, 60)}`);
    });
  }
  if (!/<Box kind="under"/.test(body)) errors.push(`${rel}: needs a "CS under the hood" box (<Box kind="under">)`);
  if (!/<Box kind="trap"/.test(body)) errors.push(`${rel}: needs at least one exam-trap box (<Box kind="trap" goal=…>)`);
  for (const g of data.goals ?? []) {
    if (g === 'coding') continue;
    if (!new RegExp(`<Box kind="trap" goal="${g}"`).test(body)) warnings.push(`${rel}: no trap box for goal "${g}"`);
  }
  if (!Array.isArray(data.sources) || data.sources.length < 2) errors.push(`${rel}: needs 2+ sources`);
  strayKeys(rel, 'title', data.title);
  for (const t of data.terms ?? []) strayKeys(rel, 'term', t);
  for (const so of data.sources ?? []) strayKeys(rel, 'source', so);

  const cardsFile = join(dir, 'cards.yaml');
  const qFile = join(dir, 'questions.yaml');
  if (!existsSync(cardsFile)) errors.push(`${rel}: missing cards.yaml`);
  else {
    const cards = parseYaml(cardsFile, readFileSync(cardsFile, 'utf8'))?.cards ?? [];
    const seen = new Set<string>();
    for (const c of cards) {
      if (seen.has(c.id)) errors.push(`${rel}/cards.yaml: duplicate card id "${c.id}"`);
      seen.add(c.id);
      unitIds.add(`${data.id}/${c.id}`);
      strayKeys(`${rel}/cards.yaml`, 'card', c);
    }
    if (cards.length < 4) errors.push(`${rel}/cards.yaml: needs 4+ cards (has ${cards.length})`);
  }
  if (!existsSync(qFile)) errors.push(`${rel}: missing questions.yaml`);
  else {
    const qs = parseYaml(qFile, readFileSync(qFile, 'utf8'))?.questions ?? [];
    const seen = new Set<string>();
    for (const q of qs) {
      if (seen.has(q.id)) errors.push(`${rel}/questions.yaml: duplicate question id "${q.id}"`);
      seen.add(q.id);
      strayKeys(`${rel}/questions.yaml`, 'question', q);
      if ((q.type === 'mcq') && (q.answer < 0 || q.answer >= (q.choices?.length ?? 0))) errors.push(`${rel}/questions.yaml: ${q.id} answer index out of range`);
      if (q.type === 'multi' && q.answer.some((a: number) => a < 0 || a >= q.choices.length)) errors.push(`${rel}/questions.yaml: ${q.id} answer index out of range`);
    }
    // A flow list like [GET, HEAD, OPTIONS] becomes separate accepted answers, so typing just "GET" would count.
    const norm = (x: unknown) => String(x).toLowerCase().replace(/[\s.,·()\-_'"`→/]/g, '');
    for (const q of qs.filter((x: any) => x.type === 'short')) {
      const [first, ...rest] = q.answer.map(String);
      // Flag only list-like answers ("A와 B", "A, B", "A · B") that also accept one part on its own.
      const listLike = /와 |과 |, | · | and |\//.test(first);
      for (const a of rest) if (listLike && norm(a).length < 0.6 * norm(first).length && norm(first).includes(norm(a))) warnings.push(`${rel}/questions.yaml: ${q.id} accepts a partial answer "${a}" (shown answer "${first}"); quote the whole list item if it was split`);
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
