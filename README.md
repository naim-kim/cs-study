# cs-study

**이거 하나로 CS 공부.** A personal study app for computer science and IT exams: concept pages, flashcards with spaced repetition, quizzes, mock tests, a glossary, a concept map and progress per exam goal.

Goals covered: **AWS SAA-C03** · **정보처리기사** · **SQLD** · **interview CS** (OS, network, DB, data structures, algorithms) · **coding concepts**. Explanations are in Korean with English terms in brackets, e.g. 서브넷(subnet).

> **Built with AI help.** The app and its content were written with Claude (Anthropic). Every page is written fresh, lists the sources it was checked against, and goes through a separate fact-check before it's marked checked. No book text, no 기출 (past exam) wording. If you find a mistake, please open an issue.

## What's inside

- **Concept pages**: diagram first, plain explanation, a "CS under the hood" box, exam traps per goal, tested snippets, recall questions, keyword cards and sources. One page per concept, tagged with every goal that uses it.
- **Review**: spaced repetition with [FSRS](https://github.com/open-spaced-repetition/ts-fsrs) (`ts-fsrs`), a daily due mix.
- **Quiz and mock tests**: per goal; SAA mock tests follow the official 65-question, 130-minute format.
- **Today**: a small daily minimum, a weekly target (missed days never count against you), progress per goal measured against the full syllabus.
- **Games**: CIDR subnet challenge, a step-by-step packet trip (DNS → TCP → TLS → HTTP).
- Progress stays in your browser (IndexedDB), with export/import. Online sync is planned.

## Run it

Needs Node 24+.

```sh
npm install
npx playwright install chromium   # Mermaid diagrams are rendered at build time
npm run dev                       # http://localhost:4321/cs-study/
npm run check                     # astro check + content rules
npm test                          # unit tests
npm run build                     # static site in dist/ + search index
```

## Add a term

Content lives in `src/content/concepts/<module>/<id>/` as `index.mdx` + `cards.yaml` + `questions.yaml`, validated by Zod schemas and `scripts/check-content.ts`. See [docs/content-guide.md](docs/content-guide.md).

With Claude Code, run `/add-term <term>`: it researches official sources, drafts the page, cards and questions, runs the snippets and the fact-check, then the checks.

## Docs

[Plan](docs/plan.md) · [decisions](docs/decisions/) · [research](docs/research/) · [content guide](docs/content-guide.md)

## Licence

Code: MIT. Content (explanations, cards, questions): CC BY 4.0. Third-party sources are linked, not copied.
