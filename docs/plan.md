# cs-study plan

Goal: **one place to learn all of CS** for Naim, with an interactive textbook, glossary, flashcards, quizzes and progress per exam goal. It has to be trustworthy, fun and useful.

Research (2026-12-31, six expert reports): [learning science](research/01-learning-science.md) · [syllabus](research/02-syllabus.md) · [sources](research/03-sources.md) · [visual design](research/04-visual-design.md) · [architecture](research/05-architecture.md) · [game/UX](research/06-game-ux.md).
Decisions: [0001 stack](decisions/0001-stack.md) · [0002 content model](decisions/0002-content-model.md) · [0003 learning design](decisions/0003-learning-design.md) · [0004 progress and sync](decisions/0004-progress-and-sync.md) · [0005 trends feed (plan)](decisions/0005-trends-feed-plan.md).
How to write a page: [content guide](content-guide.md). Add a term with `/add-term <term>`.

## Goals and exam facts (from the research, with sources there)

| Goal | Tag | Format | When |
|---|---|---|---|
| AWS SAA-C03 (guide v1.1, 2026-10-29) | `saa` | 65 questions (50 scored), 130 min, pass 720/1000. Domains: Secure 30 · Resilient 26 · High-performing 24 · Cost 20 | Exam by 2027-04-07 (top priority) |
| 정보처리기사 필기 | `jcg` | From 2027-01-01: 4 subjects, 80 questions, 2 h; 40+ per subject and 60+ average (confirm on Q-Net before building the module) | After SAA |
| SQLD | `sqld` | 50 questions, 90 min; 60+ total, no subject under 40% | H2 2027 |
| Interview CS | `interview` | Derived list (OS, network, DB, data structures, algorithms) | Ongoing |
| Coding concepts | `coding` | Concept pages only, never practice-problem solutions | Ongoing |

## What the app does

- **Concept pages** (one per concept, tagged with every goal): diagram first, plain explanation, "CS under the hood", exam traps per goal, tested snippets, 5+ recall questions with reveal, keyword cards, glossary terms, sources.
- **Review**: FSRS spaced repetition (`ts-fsrs` 6), daily due mix plus up to 10 new cards.
- **Quiz and mock tests** per goal; weak questions first; confidence tap; explanations.
- **Today**: day minimum (10 cards or 5 quiz answers), weekly target, goal progress ("SAA 3% · 정처기 0%"), SAA D-day, backup nudge.
- **Find**: instant search over concepts and terms, the full roadmap (264 syllabus concepts), glossary, concept map.
- **Games**: CIDR subnet challenge; packet trip (step-through on the request-journey primer). Planned: security group vs NACL, pick-the-AWS-service, IAM "allowed?", SQL output.
- **Settings**: export/import progress (merge or replace), desired retention, new cards a day, weekly target, SAA exam date.

## Build order

### Phase 2a · before Mon 2027-01-04 (Naim's first SAA week: IAM & AWS CLI → EC2 basics)
- [x] App basics: concept pages, cards, quizzes, mock tests, glossary, find, concept map, local progress with export/import, CIDR game
- [x] Request-journey primer (DNS → TCP → TLS → HTTP) + `dns`, `tcp-handshake`, `tls-handshake`, `http-basics`, `well-known-ports`
- [x] IAM & CLI: `aws-global-infrastructure`, `shared-responsibility-model`, `iam-users-groups`, `iam-policy`, `iam-roles`, `iam-mfa-root`, `iam-access-keys`, `aws-cli`, `iam-security-tools`
- [x] EC2 basics: `ec2-basics`, `ec2-instance-types`, `ec2-user-data`, `security-groups`, `ssh-and-instance-connect`, `ec2-purchasing-options`
- [x] Fact-check every page; tester runs app and snippets
- [x] CI (check, test, build, e2e) and Pages deploy on every push to main (Pages enabled 2026-12-31 with Naim's yes)

### Phase 2b · January, always a few days ahead of [the monthly plan](../../../hub/career/plan/monthly/2027-01.md)
| Ready by | Naim's week | Pages |
|---|---|---|
| Sat 1/9 | 1/11–1/17 EC2 storage → ELB & ASG | **Primer: block / file / object storage**; `ebs-volumes`, `ebs-snapshots`, `ami`, `instance-store`, `ebs-volume-types`, `efs`; **Primer: scaling and availability**; `scalability-vs-ha`, `horizontal-vs-vertical-scaling`, `load-balancing`, `elb-types`, `elb-features`, ASG pages; `osi-model`, `tcp-vs-udp` |
| Sat 1/16 | 1/18–1/24 RDS, Aurora, ElastiCache → Route 53 | **Primer: databases** (replication, caching, transactions); RDS/Aurora/ElastiCache pages; `dns-record-types`, `route53-routing-policies` |
| Sat 1/23 | 1/25–1/31 solutions architecture → S3 | Solutions-architecture case pages; S3 pages |
| Before VPC (Feb) | VPC section | **Full networking primer**: `ip-addressing`, `cidr`, `subnets-public-private`, `route-tables`, `nat`, `nat-gateway`, IGW vs NAT; SG vs NACL game |
| January | — | Sync (Supabase, after Naim creates the project); dashboard polish |

### Phase 2c · then
정처기 modules (after confirming the 2027 출제기준 on Q-Net), SQLD, interview CS (OS, DB internals, data structures, algorithms), more mini-games, the weekly trends page.

## How content gets made (no assumptions)

1. **Writer** (agent or `/add-term`) reads the content guide, fetches primary sources, writes the page fresh, runs every snippet (Docker when needed), runs `scripts/check-content.ts`. Status `draft`.
2. **Fact-checker** (a separate agent) reads every claim against the listed sources, fixes or removes unsupported claims, re-runs snippets, then sets `status: checked`.
3. **Tester** builds the site, runs unit and e2e tests, clicks through the review, quiz, mock and game flows on a phone-sized screen.

## Commits

- One logical change per commit, short English messages, author `naim <143364203+naim-kim@users.noreply.github.com>`.
- Personal-GitHub limit: 20 commits a day across all repos (`C:\naim\commit-queue\QUEUE.md`). Past the limit, rows go to the queue for later days.
- Ask Naim before creating the public repo, before the first push and before enabling GitHub Pages.
