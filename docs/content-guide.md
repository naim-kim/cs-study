# Content guide

How to write a concept page for cs-study. Writers (people, Claude, the `/add-term` command) and the fact-checker all follow this file.

## The trust rule

- **Every factual claim comes from a source fetched while writing.** Don't write from memory. If you can't find a source, leave the claim out.
- **Write everything fresh.** Never copy book text, documentation paragraphs, or 기출/exam-dump wording. Paraphrase in your own words. At most one short quote (under 15 words, in quotes, cited) per page.
- **Prefer primary sources:** AWS docs and the SAA-C03 exam guide, RFCs, official language/DB docs, Q-Net / 한국데이터산업진흥원 for the Korean exams. Use well-known free textbooks (OSTEP, Computer Networks: A Systems Approach, HPBN) for CS background. See `docs/research/03-sources.md` for the vetted catalog.
- **Don't reuse figures.** Draw our own diagrams. Don't commit AWS architecture icons.
- **Test every snippet.** Run CLI/code snippets (in Docker when needed). If a snippet can't be run here (for example, it needs an AWS account), say so in a comment on the snippet's first line, `# 예시: AWS 계정 필요, 실행 안 함`, and check every flag against the official CLI/command reference.
- **No solutions to coding practice problems.** Concept pages explain ideas, never a worked answer to a practice problem.
- New pages start as `status: draft`. Only the fact-checker sets `status: checked`, `checkedBy` and `checkedAt`.

## Files

One folder per concept: `src/content/concepts/<module>/<id>/`

```
index.mdx        page (frontmatter + body)
cards.yaml       flashcards
questions.yaml   recall + quiz questions
```

- `id` = folder name, kebab-case English. Take it from `src/data/syllabus.json` when the concept is there. **Never rename or reuse an id**: progress is keyed by it. To delete a card, add its unit id to `src/content/retired.yaml`.
- `module` = a module id from `src/lib/goals.ts` (`MODULES`), usually the syllabus module.

## Frontmatter

```yaml
---
id: dns
title: { ko: DNS 동작 원리, en: How DNS works }
goals: [saa, jcg, interview]        # saa | jcg (정처기) | sqld | interview | coding
module: net
order: 49                            # sort order inside the module (use saaOrder when there is one)
kind: concept                        # or primer (a longer bridge page that links several concepts)
summary: 도메인 이름을 IP 주소로 바꾸는 분산 조회 시스템. 리졸버가 루트 → TLD → 권한 서버 순으로 묻고, 답을 TTL 동안 캐시한다.
prerequisites: [ip-addressing]       # concept ids that exist
related: [dns-record-types]
terms:                               # glossary entries; each links back here
  - { ko: 리졸버, en: resolver, def: 클라이언트 대신 여러 네임서버에 차례로 물어 최종 답을 찾아 주는 서버. }
sources:                             # 2+; primary first; deepest section URL
  - { title: "RFC 1034 — Domain Names: Concepts and Facilities", url: "https://www.rfc-editor.org/rfc/rfc1034", accessed: 2026-12-31 }
updated: 2026-12-31
status: draft
---
```

## Body: order of blocks

Mayer's multimedia principles (pre-training, signaling, segmenting, spatial contiguity, coherence): key terms, then a labelled picture, then short chunks, then retrieval.

1. **Imports**: `import Box from '@/components/Box.astro'`, `import Summary from '@/components/Summary.astro'`, and `import Stepper from '@/islands/Stepper.tsx'` if used. For links to other pages in the body: `import { url as siteUrl } from '@/lib/url'` (plain `url` clashes with Astro's own export).
2. **`<Summary>` one line**: the whole idea in one sentence.
3. **Diagram first** (required, before the first `##`): a ` ```mermaid ` block (flowchart, sequenceDiagram, packet, stateDiagram…), and/or a `<Stepper client:visible …/>` for processes. Label everything in Korean, with English terms in brackets where helpful. Keep it under ~12 nodes.
4. `## 한눈에 보기`: 3–6 short bullets or a small table.
5. `## 설명`: plain explanation in short sections (`###`), 2–4 sentences each. Korean with English terms in brackets on first use: `서브넷(subnet)`.
6. `<Box kind="analogy">` (optional): an analogy **plus its limit** ("이 비유가 틀리는 지점: …").
7. `<Box kind="under">` (required): **CS under the hood**, the layer below (packets, kernel, data structures, algorithms) that makes the concept work.
8. `<Box kind="misconception">` (optional): a common misunderstanding, and why it's wrong.
9. `## 시험 포인트`: one `<Box kind="trap" goal="…">` per goal in `goals` (except `coding`). Name the specific trap ("X처럼 보이지만 Y"). For SAA, tie it to the exam guide domain/task statement when you can. Don't copy exam questions.
10. `## 직접 해보기` (when useful): tested CLI/code snippets with expected output. Mark ones that need an AWS account.
11. Recall questions, cards, terms and sources are rendered **automatically** from the YAML/frontmatter. Don't repeat them in the body.

Length: 600–1,500 Korean words of body. Short sentences. No filler.

### Stepper data

```mdx
<Stepper client:visible label="TCP 3-way handshake"
  nodes={[{ id: 'c', label: '클라이언트' }, { id: 's', label: '서버' }]}
  steps={[
    { active: ['c'], title: '1. SYN', msg: 'SYN seq=x', text: '클라이언트가 연결을 열자고 요청한다…' },
  ]} />
```

## cards.yaml

```yaml
cards:
  - id: what-resolver           # stable kebab-case id, unique in this file
    front: DNS 리졸버(resolver)는 무엇을 하나?
    back: 클라이언트 대신 루트·TLD·권한 네임서버에 차례로 물어 최종 답을 찾고, TTL 동안 캐시한다.
    why: 브라우저가 매번 루트까지 가지 않아도 되는 이유가 리졸버 캐시다.   # optional "why" line
  - id: ttl
    type: cloze
    front: DNS 응답은 {{c1::TTL}} 동안 캐시된다.
  - id: port
    type: reverse                 # also asked back-to-front
    front: DNS 기본 포트
    back: 53
```

Rules: one fact per card; 6–15 cards per concept; include "why/how" cards, not only definitions; cloze for key numbers and names; English term on the card when the exam uses it.

## questions.yaml

```yaml
questions:
  - id: r-resolver-order          # recall (type: short): shown on the page with reveal, and in quizzes
    type: short
    stem: 캐시가 비어 있을 때 리졸버가 묻는 네임서버 순서는?
    answer: [루트 → TLD → 권한 네임서버, 루트-TLD-권한]   # first = shown answer; others = accepted typed variants
    explanation: …
  - id: q-port
    type: mcq
    stem: …
    choices: [UDP 53, TCP 80, UDP 123, TCP 22]
    answer: 0                      # index into choices
    explanation: 정답 이유 + 오답들이 왜 틀린지.
    goals: [saa]                   # optional; defaults to the page's goals
    difficulty: 2                  # 1 easy · 2 normal · 3 hard
  - id: q-multi
    type: multi
    choices: [...]
    answer: [0, 2]                 # 2+ correct indexes
  - id: q-order
    type: order
    stem: 순서대로 놓으세요.
    choices: [첫째, 둘째, 셋째]     # written in the CORRECT order; the app shuffles
```

Rules: **5+ `short` recall questions** and **3+ quiz questions** (mcq/multi/order) per concept. Every explanation says why the right answer is right and why the tempting wrong one is wrong. SAA-style questions are short scenarios ("요구 사항: … 가장 비용 효율적인 방법은?") written fresh.

## Checks

```
npx tsx scripts/check-content.ts    # cross-file rules (diagram first, boxes, 5+ recall, ids)
npm run build                        # Zod schema validation + render
```

The fact-checker reads every claim against the listed sources, fixes or removes anything unsupported, re-runs the snippets, then sets `status: checked`, `checkedBy: fact-checker`, `checkedAt: <date>`.
