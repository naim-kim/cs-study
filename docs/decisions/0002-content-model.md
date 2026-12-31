# 0002 · Content model: one folder per concept, tagged by goal

Date: 2026-12-31 · Status: accepted · Research: [02-syllabus](../research/02-syllabus.md), [05-architecture](../research/05-architecture.md)

## Decision
- One folder per concept: `index.mdx` + `cards.yaml` + `questions.yaml` under `src/content/concepts/<module>/<id>/`.
- Each concept is tagged with every goal that uses it: `saa`, `jcg` (정보처리기사), `sqld`, `interview`, `coding`. Overlapping topics live once.
- The unified syllabus (`src/data/syllabus.json`, 264 concepts from the official SAA-C03 guide, 정처기 출제기준, SQLD subjects and derived interview lists) is the roadmap: concept ids come from it, and goal progress is measured against it.
- Stable ids: progress is keyed by `conceptId/cardId` (`:rev`, `:cN` suffixes). Ids are never reused; removed ones go in `src/content/retired.yaml`.
- Every page lists 2+ sources and starts as `status: draft`; the fact-checker sets `checked`.
- Required blocks per page (enforced by the checker): diagram before the first section, a "CS under the hood" box, exam-trap boxes, 5+ recall questions, 3+ quiz questions, 4+ cards.

## Why
- Sibling YAML keeps the MDX header small and lets cards change without touching prose.
- Tagging instead of per-exam copies means one fix updates every goal.
