# 0001 · Stack: Astro static site + Preact islands

Date: 2026-12-31 · Status: accepted · Research: [05-architecture](../research/05-architecture.md)

## Decision
- **Astro 7** (`astro@7.5.5`), static output, deployed to GitHub Pages at `naim-kim.github.io/cs-study` (`base: '/cs-study'`).
- Content collections with **Zod** schemas (`src/content.config.ts`) plus a cross-file checker (`scripts/check-content.ts`).
- **MDX** concept pages; **Preact** islands only where state is needed (review, quiz, dashboard, games, stepper).
- Diagrams: Mermaid rendered **at build time** by `rehype-mermaid` (`img-svg`, light + dark), so phones download no Mermaid JS. The concept map is the one page that loads Mermaid in the browser (lazy).
- Tests: Vitest for `src/lib`, Playwright for e2e. CI on Node 24.

## Why
- Only option checked that gives schema-validated content, MDX and zero-JS pages by default.
- Starlight's docs layout would fight the dashboard, card and game screens; Next.js static export ships the React runtime on every interactive page and has no content schema.

## Consequences
- Every internal link goes through `url()` (`src/lib/url.ts`) because of the `/cs-study` base.
- Mermaid build needs Chromium (Playwright) in CI.
- Astro 7's default Markdown processor no longer runs rehype plugins, so `@astrojs/markdown-remark` is a direct dependency.
