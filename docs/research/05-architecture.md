# 05 — Architecture for the cs-study site

Research run: 2026-12-31. Every version, API and limit below comes from a page fetched in this run. The URLs are listed under Sources. Versions are the npm `latest` dist-tag on that date. Re-check them when the project is scaffolded.

## Decision

| Area | Choice |
|---|---|
| Framework | **Astro 7** (`astro@7.5.5`), static output, content collections with Zod, `@astrojs/mdx@8.2.1` |
| Islands | **Preact** (`preact@11.3.0`, `@astrojs/preact@6.1.7`). Small pieces stay plain TS |
| SRS | **ts-fsrs 6** (`ts-fsrs@6.0.1`, MIT). Use the v6 `DefaultScheduler` API, not the legacy `fsrs()` names |
| Content | One folder per concept: `index.mdx` + `cards.yaml` + `questions.yaml`, each in its own Zod-validated collection |
| Local data | IndexedDB through `idb-keyval@6.3.0`, one versioned JSON document per store, with export/import from day one |
| Sync (later) | **Supabase** free plan, magic link + GitHub OAuth, publishable key in the client, RLS owner-only policies. Last write wins per card, review logs merged as a union |
| Search | **Pagefind** (`pagefind@1.6.0`) after `astro build` |
| Diagrams | `rehype-mermaid` with `img-svg` + `dark` at build time |
| Tests / CI | Vitest `5.1.2`, Playwright `1.66.1`. GitHub Actions on Node 24: check → test → build → deploy with `withastro/action@v6` |
| Deploy | GitHub Pages project site: `site: 'https://naim-kim.github.io'`, `base: '/cs-study'` |

**Why Astro.** It is the only option here that gives Zod-checked content, MDX and zero-JS pages by default, with JS only where an island needs it. Starlight (`@astrojs/starlight@0.43.4`, peer `astro ^7.2.10`) is built on Astro and could provide the docs shell. But its layout is aimed at documentation, and the dashboard, flashcard and game pages would fight it. Plain Astro keeps the option to borrow Starlight later. Next.js static export works (`output: 'export'`, output in `out/`). However, every interactive page ships the React runtime, and Next has no built-in content schema. VitePress and Docusaurus were not checked in this run, so they are not compared here.

---

## 1. Static framework: Astro

**Content layer API (verified).** Collections are defined in `src/content.config.ts`. `defineCollection` and `reference` come from `astro:content`, `glob` and `file` from `astro/loaders`, and **`z` from `astro/zod`** (not `astro:content`). Astro 7.5.5 depends on `zod ^4.6.7`, so schemas are written in Zod 4.

```ts
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
```

- `glob({ pattern, base })` turns each Markdown/MDX file into an entry.
- `file()` parses JSON and YAML automatically. Entries need an `id`, either as an object key or as an `id` property in an array.
- `reference('concepts')` makes the build fail on an unknown id. Use it for `related` and `prerequisites`.
- `getCollection()` order is not deterministic, so always sort by `module` and `order`.
- `render(entry)` returns `<Content />`.

**Runtime.** Astro needs Node `v22.23.4+`. `ts-fsrs@6` declares `engines: node >=24.0.0`, so the project should pin **Node 24** (`.nvmrc`). `withastro/action`'s `node-version` input already defaults to `24`.

**GitHub Pages (verified).** For a project page, set `site: 'https://naim-kim.github.io'` and `base: '/cs-study'`. The workflow uses `actions/checkout@v7`, `withastro/action@v6` and `actions/deploy-pages@v5`, with permissions `contents: read, pages: write, id-token: write`. Set Settings → Pages → Source to "GitHub Actions" and commit the lockfile. Because of `base`, every internal link and asset must go through `import.meta.env.BASE_URL`. Write a `url()` helper and lint against hard-coded `/...` links.

## 2. Islands: Preact

Astro renders framework components to HTML on the server. Only hydrated components ship JS, and a framework runtime is sent once per page. Directives: `client:load`, `client:idle`, `client:visible` (JS not sent until the component is on screen), `client:media`, `client:only`.

| Option | Notes |
|---|---|
| Vanilla TS | No runtime. Good for small widgets (reveal answer, copy button, theme toggle). The flashcard queue, quiz state and dashboard would turn into hand-written DOM code |
| **Preact** | The npm description says "Fast 4kb"; the homepage says "3kB" (it does not say whether that is gzipped). Same hooks/JSX model as React. `@astrojs/preact` peer `preact ^10.6.5 \|\| ^11.0.0`. `compat: true` is available if a React-only library is ever needed |
| React | Same API, larger runtime. This run fetched no size figure for React |
| Svelte | Not checked in this run |

**Pick Preact.** Use `client:visible` for heavy widgets on long pages and `client:only="preact"` for the review screen and dashboard, since they read IndexedDB and have nothing useful to render at build time. Keep the scheduler and storage code framework-free in `src/lib/` so it can be unit-tested without a DOM. Set a bundle budget in CI, for example by failing if any island chunk in `dist/_astro` grows past a set gzip size. Phones are the main target.

## 3. FSRS: ts-fsrs 6

`ts-fsrs@6.0.1`, licence MIT, ships ESM, CJS and UMD. **v6 changed the API.** The names in the brief (`createEmptyCard`, `fsrs()`, `repeat`, `next`, `get_retrievability`, `request_retention`) are now legacy. The migration guide maps them as follows:

| Legacy (≤v5) | v6 |
|---|---|
| `fsrs(generatorParameters({...}))` | `await DefaultScheduler({...})` (defaults to the FSRS-7 model) |
| `createEmptyCard(now)` | `scheduler.newCard({ now, cardId })` |
| `f.repeat(card, now)` | `scheduler.preview({ card, now })`, an iterable of `{ grade, card, revlog }` |
| `f.next(card, now, grade)` | `scheduler.review({ card, now, grade })`, which returns `{ card, revlog }` without mutating the input |
| `f.rollback` / `f.forget` | `scheduler.rollback({ card, revlog })` / `scheduler.forget({ card, now })` |
| `f.get_retrievability(...)` | `scheduler.model.forgettingCurve(memoryState, elapsedDays)`, a number from 0 to 1. Handle new cards separately |
| `request_retention`, `enable_fuzz`, `w` | `desiredRetention`, `enableFuzz`, `weights`. Also `maximumInterval`, `learningSteps`, `relearningSteps`, `enableShortTerm` |

- **Enums:** `Rating` is Manual 0, Again 1, Hard 2, Good 3, Easy 4. `State` is New 0, Learning 1, Review 2, Relearning 3.
- **Card fields** (from the doc's inferred type): `cardId, stability, stabilityFast, difficulty, dueAt, lastReviewAt, reps, lapses, scheduledDays, learningStep, state, scheduleStatus`.
- `elapsed_days` is gone. Elapsed time is computed from timestamps.
- In review logs, the timestamp field is now `reviewTime`.

**Serialization.** The docs do not ship a JSON helper. They say to convert stored date strings back to `Date` and validate at the storage boundary. So store cards as JSON with ISO strings, and on load run a Zod schema that uses `z.coerce.date()` for `dueAt`, `lastReviewAt` and `reviewTime`. Pin the exact v6 version, as the migration guide advises, because the field shape is part of our stored data.

**Settings.** Start at `desiredRetention: 0.9` (the doc's example value; higher means more reviews) and `enableFuzz: true`. Cap `maximumInterval` at around the exam date horizon. Use the default weights. Parameter training needs the separate `@open-spaced-repetition/binding` package and is out of scope.

**Open item.** The fetched docs do not say whether `DefaultScheduler` runs in browsers without WASM. The README says browser/WASI setup is documented in the binding package, which suggests WASM is only needed for training. Verify this with a 10-line spike in the first week, and measure its gzip size.

## 4. Content schema

**Where cards and questions live: sibling YAML files.** Frontmatter arrays of multi-line Q&A are awkward to edit and make the MDX header huge. Sibling files keep each concept self-contained, let `file()`/`glob()` validate them as separate collections, and allow card-only edits without touching prose.

```
src/content/concepts/network/tcp-handshake/
  index.mdx        # concept page
  cards.yaml       # flashcards
  questions.yaml   # quiz items
```

Collections: `concepts` uses `glob({ pattern: '**/index.mdx', base })`. `cards` and `questions` use a `glob` over `**/cards.yaml` / `**/questions.yaml`, where each file holds a list and a small custom loader (or a parser that flattens the list) emits one entry per item. A build-time check (`scripts/check-content.ts`) enforces the rules Zod cannot express across files.

```ts
const Goal = z.enum(['net-plus', 'aws-saa', 'cs-interview' /* from 01–04 docs */]);
const Id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);     // kebab-case, never reused
const LocalText = z.object({ ko: z.string().min(1), en: z.string().min(1) });

// (a) concept frontmatter
const concept = z.object({
  id: Id,                                   // equals folder name; checked by script
  title: LocalText,
  goals: z.array(Goal).min(1),
  module: z.string(),
  order: z.number().int(),
  summary: z.string().max(200),             // Korean, one or two sentences
  tags: z.array(z.string()).default([]),
  related: z.array(reference('concepts')).default([]),
  prerequisites: z.array(reference('concepts')).default([]),
  sources: z.array(z.object({
    title: z.string(), url: z.url(), accessed: z.coerce.date(),
  })).min(1),
  updated: z.coerce.date(),
  status: z.enum(['draft', 'checked']),
  checkedBy: z.string().optional(),
  checkedAt: z.coerce.date().optional(),
}).refine(d => d.status !== 'checked' || (d.checkedBy && d.checkedAt),
  { message: 'checked needs checkedBy and checkedAt' });

// (b) card item (cards.yaml is a list of these)
const card = z.object({
  id: Id,                                   // full id = `${conceptId}/${id}`
  type: z.enum(['basic', 'cloze', 'reverse']),
  front: z.string().min(1),                 // cloze: "TCP는 {{c1::3-way}} handshake"
  back: z.string().optional(),              // required unless cloze (refine)
  goals: z.array(Goal).optional(),          // defaults to the concept's goals
}).refine(c => c.type === 'cloze' ? /\{\{c\d+::/.test(c.front) : !!c.back);

// (c) question item
const question = z.discriminatedUnion('type', [
  base.extend({ type: z.literal('mcq'),   choices: z.array(z.string()).min(2), answer: z.number().int() }),
  base.extend({ type: z.literal('multi'), choices: z.array(z.string()).min(2), answer: z.array(z.number().int()).min(1) }),
  base.extend({ type: z.literal('short'), answer: z.array(z.string()).min(1) }), // accepted answers, normalised
  base.extend({ type: z.literal('order'), choices: z.array(z.string()).min(2), answer: z.array(z.number().int()) }),
]);
// base = { id: Id, stem: string, explanation: string, goals: Goal[].optional(), difficulty: 1|2|3 }
```

**Stable IDs.**
- Progress is keyed by `conceptId/itemId`, never by file path, array index or text hash, so text edits keep progress.
- A reverse card yields two review units: `…/id` and `…/id:rev`.
- A cloze yields one unit per `cN`: `…/id:c1`.
- `check-content` fails on duplicate ids, on an id that differs from its folder name, and on any id that disappears from `main` without being listed in `src/content/retired.yaml`. That way, deleting a card is a deliberate act, and old progress can be archived instead of silently orphaned.
- Choice indices in `answer` are fine because quiz attempts store the chosen **text** as well.

## 5. Local progress model

**Storage.** Use IndexedDB through `idb-keyval` (Apache-2.0, "super-simple-small keyval store"). MDN says localStorage is capped at about 5 MiB per origin and throws `QuotaExceededError`. A review log grows without bound, so it does not belong there. Use localStorage only for the UI theme.

- Call `navigator.storage.persist()` after the first review. Chromium and Safari grant or deny it silently, based on how the user has interacted with the site.
- MDN warns that Safari, with cross-site tracking prevention on, **deletes script-created data after seven days with no interaction**. On iPhone, that makes export, and later sync, a real need rather than a nice extra. Show a "last backup" age on the dashboard and nudge after 7 days.

**Shape (one key per store):**

```ts
type ProgressDoc = {
  schemaVersion: 1;
  deviceId: string;                         // uuid, made on first run
  cards: Record<UnitId, {
    fsrs: SerializedCard;                   // ts-fsrs v6 fields, dates as ISO strings
    updatedAt: string;                      // ISO, set on every review/suspend
    suspended?: boolean;
  }>;
  reviewLog: Array<{ id: string; unitId: UnitId; grade: 1|2|3|4;
                     reviewTime: string; revlog: SerializedRevlog; deviceId: string }>;
  quizAttempts: Array<{ id: string; mode: 'quiz'|'mock'; goal?: Goal;
                        startedAt: string; finishedAt?: string;
                        items: Array<{ questionId: string; given: unknown; correct: boolean; ms: number }> }>;
  gameScores: Record<GameId, Array<{ at: string; score: number }>>;
  streak: { days: string[] };              // 'YYYY-MM-DD' in Asia/Seoul; derived, rebuilt from logs
  settings: { desiredRetention: number; dailyNew: number; goals: Goal[] };
};
```

- Each log and attempt `id` is a uuid. That makes merging a set union.
- Streak days are **derived** from review and quiz timestamps in KST, so a sync can never produce a wrong streak.
- Dashboard "progress per goal" = units with `state === Review` and retrievability ≥ 0.9, divided by all units tagged with that goal, plus mock-test scores.

**Export / import.**
- Export: a `cs-study-progress-YYYYMMDD.json` file containing `{ app: 'cs-study', exportedAt, ...ProgressDoc }`.
- Import: parse, run migrations up to the current `schemaVersion`, validate with Zod, then offer **merge** (same algorithm as sync) or **replace**.

**Migrations.** `src/lib/progress/migrations.ts` holds an ordered list of `(doc) => doc` functions, one per version, each unit-tested with a fixture file. Run them on load and on import. Never write a document with an unknown future version. Show "update the page" instead.

## 6. Sync later

**Supabase free plan (pricing page):**
- 500 MB database per project, 50,000 MAU, 5 GB egress, 1 GB file storage.
- 2 active projects.
- **"Free projects are paused after 1 week of inactivity."**

One learner who reviews daily from three devices generates activity, but a two-week break would pause the project. The client must therefore treat sync failure as normal: local-first, with an "offline / paused" badge. Restoring the project is a manual step for the owner in the dashboard.

**Keys.**
- The publishable key (`sb_publishable_…`, legacy `anon` JWT) is "safe to expose online" and resolves to the `anon`/`authenticated` roles, so RLS limits what it can reach.
- The secret key (`sb_secret_…`, legacy `service_role`) bypasses RLS and must never reach the browser, the repo or the build.
- Put `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_PUBLISHABLE_KEY` in GitHub Actions **variables** (they are public anyway). Use repository **secrets** only for anything non-public, of which this design has none.
- The owner creates the project and pastes both values themselves.

**Auth on a static site.**
- Magic link: `supabase.auth.signInWithOtp({ email, options: { emailRedirectTo, shouldCreateUser: false } })`. Set `shouldCreateUser: false` after the owner's account exists, so strangers cannot sign up. Limits: one request per 60 s, links expire after 1 h, and custom SMTP is recommended for production.
- GitHub OAuth: `signInWithOAuth({ provider: 'github', options: { redirectTo } })`. The GitHub client secret lives only in the Supabase dashboard. The callback is `https://<ref>.supabase.co/auth/v1/callback`.
- Set the Site URL to `https://naim-kim.github.io/cs-study/` and add exact redirect URLs. The docs recommend exact paths in production and `**` only for local development.

**Schema and RLS.**

```sql
create table progress_cards (
  user_id uuid not null default auth.uid() references auth.users,
  unit_id text not null, data jsonb not null, updated_at timestamptz not null,
  primary key (user_id, unit_id));
create table review_log (
  user_id uuid not null default auth.uid() references auth.users,
  id uuid primary key, unit_id text not null, review_time timestamptz not null, data jsonb not null);
alter table progress_cards enable row level security;
alter table review_log enable row level security;
create policy "own_select" on progress_cards for select to authenticated using ((select auth.uid()) = user_id);
create policy "own_insert" on progress_cards for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own_update" on progress_cards for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
-- same select/insert for review_log (append-only: no update/delete policy)
```

These follow the docs: name the role with `to authenticated`, and wrap `auth.uid()` in `select` so it is cached per statement. Also revoke the default grants for `anon`.

**Sync algorithm** (runs on app open, after each session and on `online`):
1. Push review-log rows not yet uploaded (`upsert` on `id`, ignore duplicates).
2. Pull review-log rows with `review_time > lastPulledAt` (minus a 1-day safety window) and union them by `id`.
3. Exchange card rows changed since the last sync. For each `unit_id`, keep the side with the newer `updated_at` (last write wins).
4. **Repair step:** if the merged log has a review newer than the winning card's `lastReviewAt`, replay that unit's log through `scheduler.review` from the newest card snapshot. This fixes the two-devices-offline case, where LWW alone would drop a review.
5. Store `lastSyncedAt`. Streaks and stats are recomputed from the merged log.

**Alternatives.**

| | Free limits fetched | Fit |
|---|---|---|
| Firebase Spark | Firestore 1 GiB stored, 50K reads/day, 20K writes/day, 20K deletes/day. Auth 50K MAU | Works. Pricing page lists no pausing. Security rules instead of SQL RLS, and a document model. A good fallback if pausing becomes annoying |
| Cloudflare D1 (Workers Free) | 5 M rows read/day, 100 K rows written/day, 5 GB, 10 DBs. Errors once the daily limit is hit, reset 00:00 UTC | Needs a Worker for the API and for auth. More code to own; not checked further in this run |
| PocketBase | Self-hosted, so not free hosting | Rejected per brief |

**Pick Supabase** for SQL, RLS and built-in GitHub and magic-link auth. Keep a `SyncAdapter` interface (`pushLogs`, `pullLogs`, `pushCards`, `pullCards`) so Firebase can be swapped in.

## 7. Diagrams, search, tests, CI

**Mermaid.** Use `rehype-mermaid` with `strategy: 'img-svg'` and the `dark` option. This renders at build time into a `<picture>` with a dark variant, so phones download zero Mermaid JS. Its default `inline-svg` and `img-svg` strategies need Playwright and Chromium wherever the plugin runs outside a browser, so CI must run `npx playwright install --with-deps chromium` before the build. That browser is shared with the e2e tests. Fallback: `pre-mermaid` plus client-side Mermaid only on pages that need interactivity.

**Search.** Run Pagefind 1.6.0 as a CLI after the build: `pagefind --site dist`. It writes `/pagefind/` and needs no server. Use the Component UI (`<pagefind-modal-trigger>` / `<pagefind-modal>`, new in 1.5.0). Set `<html lang="ko">`.

Korean caveat: the multilingual page lists Korean with UI translations but **no stemming**, and describes whitespace-free segmentation only for Chinese, Japanese and Thai. Korean is space-separated, so whole words match, but particles (토큰**을**, TCP**는**) will not. Mitigations:
- Index the English title and tags too (`data-pagefind-meta`).
- Add a client-side filter over the glossary JSON for exact terms.

**Tests.**
- Vitest 5.1.2 for `src/lib/**`: scheduler wrapper, migrations, merge and sync (property tests: merge is commutative and idempotent), cloze parsing, CIDR math.
- Playwright 1.66.1 e2e against `astro preview` with the `/cs-study` base, on mobile emulation (Pixel and iPhone profiles): review a card, take a quiz, run an export→import round-trip, check the 404 and base links.

**CI (`.github/workflows/ci.yml` on PR and push; deploy only on `main`):**
1. `npm ci`
2. `npm run check` (`astro check` + `tsc --noEmit` + `check-content`)
3. `npm run test`
4. `npx playwright install --with-deps chromium`
5. `npm run build` (astro build + pagefind)
6. `npm run e2e`
7. Bundle-size check
8. On `main`, a separate `deploy.yml` uses `withastro/action@v6` → `actions/deploy-pages@v5`. Because Mermaid needs Chromium during the build, either pass a custom `build-cmd` after installing Chromium, or build in our own job and upload with `actions/upload-pages-artifact`. Decide this while scaffolding.

## 8. Layout and scripts

```
cs-study/
├─ astro.config.mjs            # site, base:'/cs-study', mdx(), preact(), rehype-mermaid
├─ src/
│  ├─ content.config.ts        # concepts, cards, questions, glossary collections
│  ├─ content/
│  │  ├─ concepts/<module>/<id>/{index.mdx,cards.yaml,questions.yaml}
│  │  ├─ glossary.yaml         # file() loader: id, term{ko,en}, def, conceptId
│  │  ├─ goals.yaml            # exam goals, modules, weights
│  │  └─ retired.yaml          # ids removed on purpose
│  ├─ lib/
│  │  ├─ srs/                  # ts-fsrs wrapper, unit ids, cloze expansion
│  │  ├─ progress/             # schema.ts (Zod), store.ts (idb-keyval), migrations.ts, export.ts, merge.ts
│  │  ├─ sync/                 # SyncAdapter, supabase.ts (lazy-imported)
│  │  └─ url.ts                # BASE_URL-aware links
│  ├─ islands/                 # Preact: Review.tsx, Quiz.tsx, MockTest.tsx, Dashboard.tsx, ConceptMap.tsx
│  │  └─ games/                # CidrChallenge.tsx, PickAwsService.tsx, PacketTrip.tsx
│  ├─ layouts/  components/    # Astro, zero JS
│  └─ pages/                   # index, concepts/[...id], glossary, map, review, quiz, mock, games/*, settings, 404
├─ scripts/check-content.ts    # cross-file id rules, retired ids, goal coverage
├─ tests/{unit,e2e,fixtures}/
├─ docs/research/
├─ .github/workflows/{ci.yml,deploy.yml}
└─ .nvmrc                      # 24
```

```json
{
  "scripts": {
    "dev": "astro dev",
    "check": "astro check && tsc --noEmit && tsx scripts/check-content.ts",
    "test": "vitest run",
    "build": "astro build && pagefind --site dist",
    "preview": "astro preview",
    "e2e": "playwright test",
    "ci": "npm run check && npm run test && npm run build && npm run e2e"
  }
}
```

Load the Supabase client with a dynamic `import()` only when sync is turned on, so phones that never log in never download it (`@supabase/supabase-js@2.121.0` on the check date).

## Sources

- https://registry.npmjs.org/astro/latest — astro 7.5.5, zod ^4.6.7
- https://registry.npmjs.org/@astrojs/mdx/latest — 8.2.1
- https://registry.npmjs.org/@astrojs/preact/latest — 6.1.7, peer preact
- https://registry.npmjs.org/@astrojs/starlight/latest — 0.43.4
- https://registry.npmjs.org/preact/latest — 11.3.0
- https://registry.npmjs.org/ts-fsrs/latest — 6.0.1, MIT, node >=24
- https://registry.npmjs.org/pagefind/latest — 1.6.0
- https://registry.npmjs.org/@supabase/supabase-js/latest — 2.121.0
- https://registry.npmjs.org/vitest/latest — 5.1.2
- https://registry.npmjs.org/@playwright/test/latest — 1.66.1
- https://registry.npmjs.org/idb-keyval/latest — 6.3.0
- https://docs.astro.build/en/guides/content-collections/
- https://docs.astro.build/en/guides/deploy/github/
- https://docs.astro.build/en/guides/framework-components/
- https://docs.astro.build/en/guides/integrations-guide/preact/
- https://docs.astro.build/en/install-and-setup/
- https://github.com/withastro/action
- https://nextjs.org/docs/app/guides/static-exports
- https://preactjs.com/
- https://github.com/open-spaced-repetition/ts-fsrs
- https://github.com/open-spaced-repetition/ts-fsrs/blob/main/packages/fsrs/README.md
- https://cdn.jsdelivr.net/npm/ts-fsrs@6.0.1/README.md
- https://open-spaced-repetition.github.io/ts-fsrs/
- https://open-spaced-repetition.github.io/ts-fsrs/guide/migration
- https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria
- https://supabase.com/pricing
- https://supabase.com/docs/guides/api/api-keys
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/auth/redirect-urls
- https://supabase.com/docs/guides/auth/social-login/auth-github
- https://supabase.com/docs/guides/auth/auth-email-passwordless
- https://firebase.google.com/pricing
- https://developers.cloudflare.com/d1/platform/pricing/
- https://pagefind.app/docs/
- https://pagefind.app/docs/multilingual/
- https://github.com/remcohaszing/rehype-mermaid
