---
name: add-term
description: Add a new concept or term to cs-study — research official sources, draft index.mdx + cards.yaml + questions.yaml, test snippets, fact-check, run the checks. Use when the user types /add-term <term> or asks to add a term, concept or page to cs-study.
---

# /add-term <term>

Add one concept page to cs-study. Follow `docs/content-guide.md` exactly: it is the source of truth for layout, blocks, cards and questions.

## Steps

1. **Pick the id and goals.**
   - Look for the term in `src/data/syllabus.json` (search `titleKo`, `titleEn`, `id`). If it's there, use its `id`, `module`, `goals` and `saaOrder`.
   - If not, choose a kebab-case English id, a module from `MODULES` in `src/lib/goals.ts`, and the goals that really test it. Tell the user it's outside the syllabus.
   - Stop if `src/content/concepts/**/<id>/` already exists: offer to improve that page instead.
2. **Research. Never write from memory.**
   - Fetch primary sources with WebFetch/WebSearch: AWS docs and the current SAA-C03 exam guide; RFCs on rfc-editor.org; official language/DB docs; Q-Net / 한국데이터산업진흥원 for 정처기/SQLD. Use the vetted catalog in `docs/research/03-sources.md`.
   - Keep notes of which source supports which claim. Drop any claim you can't source.
3. **Draft** `index.mdx`, `cards.yaml`, `questions.yaml` in `src/content/concepts/<module>/<id>/`:
   - Korean, with English terms in brackets on first use.
   - Diagram first, a "CS under the hood" box, a trap box per goal, 5+ `short` recall questions, 3+ quiz questions, 6–15 cards, glossary `terms`, 2+ `sources` with today's `accessed` date.
   - Write fresh. No copied documentation or book text, no 기출 wording. No solutions to coding practice problems.
   - `status: draft`.
4. **Test every snippet.** Run it (use Docker, e.g. `docker run --rm alpine …`, `docker run --rm amazon/aws-cli <cmd> help` to verify AWS CLI flags). Paste real, trimmed output. Mark commands that need an AWS account with `# 예시: AWS 계정 필요, 실행 안 함`.
5. **Fact-check with a separate agent.** Spawn a subagent (model: fable when available) with only the three files and the source list. Ask it to verify every claim against the sources by fetching them, fix or remove anything unsupported, re-run snippets, and report. Apply its fixes. Only then set `status: checked`, `checkedBy: fact-checker`, `checkedAt: <today>`.
6. **Run the checks** from the repo root and fix every error:
   ```
   npx tsx scripts/check-content.ts
   npm run build
   ```
7. **Report** to the user: the page path, goals, sources used, anything dropped as unverifiable, and the fact-check result. Don't commit unless the user asks; follow the commit schedule in `C:\naim\commit-queue\QUEUE.md` (20 commits a day across personal repos).

## Promoting a trends item

If the user passes a link from the weekly trends page, treat it as a starting point only: research the term from primary sources as above, never from the article text.
