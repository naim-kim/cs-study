# 06 · Game & UX design

Aim: **fun and useful, not flashy.** Every screen and game exists to make retrieval, spacing, teach-back and drawing faster on a phone, held in one hand on the subway. Research claims below cite only sources fetched for this document. Technical facts used in games cite AWS docs or RFCs. Sources are listed at the end.

---

## 1. Information architecture

### Navigation: 4 bottom tabs + a "more" sheet

Bottom tabs sit in the thumb zone. Four is enough and keeps each target wide.

| Tab | Contains |
|---|---|
| **오늘** (Today) | Minimum, due mix, streak/week, goal progress |
| **복습** (Review) | Cards, quiz, mock test launcher |
| **게임** (Games) | Mini-games list |
| **찾기** (Find) | Glossary search, concept pages, concept map |
| ☰ (top-right) | Settings: export/import JSON, study days, goals, later login |

Concept pages are reached from Find, from any card's "개념 보기" link, and from mock-test review. They are not a tab.

### Wireframes (phone, ~360 px wide)

**Today**
```
┌──────────────────────────────┐
│ 12/31 (목)            ☰      │
│ SAA ▓▓▓▓▓▓░░░░ 42%  D-97     │
│ 정처기 ▓▓░░░░░░░░ 18%         │
├──────────────────────────────┤
│ 오늘의 미니멈                 │
│ ┌──────────────────────────┐ │
│ │ 복습 카드 10장  (~6분)    │ │
│ │ [      시작하기      ]    │ │  ← big primary button, lower half
│ └──────────────────────────┘ │
│ 이번 주  ● ● ○ ○  (목표 4일)  │
│ 쉼표 남음: 2                  │
├──────────────────────────────┤
│ 더 하고 싶다면                │
│ · CIDR 챌린지 (3분)           │
│ · 서비스 고르기 5문제          │
├──────────────────────────────┤
│ [오늘] [복습] [게임] [찾기]   │
└──────────────────────────────┘
```

**Card review** (one-hand: thumb taps the bottom half only)
```
┌──────────────────────────────┐
│ 3 / 10            ✕ 그만     │
│                              │
│  NACL은 stateful일까,         │
│  stateless일까?               │
│                              │
│  (먼저 떠올려 보고 탭하세요)   │
├──────────────────────────────┤
│ [        답 보기         ]   │
└──────────────────────────────┘
 after reveal:
│ [다시] [어려움] [알맞음] [쉬움] │  ← 4 equal buttons, ≥44px tall
```

**Concept page**
```
┌──────────────────────────────┐
│ ← Security Group             │
│ 한 줄 요약                    │
│ 그림 (탭하면 확대)            │
│ 헷갈리는 짝: NACL  →          │
│ 내 말로 설명하기 [✎]          │  ← teach-back box, saved locally
│ 관련 카드 8 · 관련 게임 1     │
│ 출처: AWS VPC 문서 ↗          │
└──────────────────────────────┘
```

**Glossary**: search field pinned at the bottom (thumb reach), results above, each row "용어 · 한 줄 · 목표 태그(SAA/정처기/SQLD/면접)".

**Concept map**: a list-first view (parent → children, collapsible) with an optional pan/zoom graph. Nodes are coloured by mastery band (see §3 feed). A list is the accessible default and works one-handed. The graph is a bonus for desk time.

**Mock test**: full-screen, question counter + timer at top, flag button, answer options as full-width rows, "이전/다음" at bottom.

---

## 2. Daily loop and streak rules

### Loop
1. Open app → Today shows **one** primary button: 오늘의 미니멈.
2. Minimum = whichever is smaller *today*: **10 due cards** or **1 short quiz (5 Qs)**. On SAA evenings (Mon/Wed/Thu) the minimum leans SAA. On other days it is a due mix.
3. Finish → "오늘 할 일 끝 ✓". The day counts. Below it, optional "더 하고 싶다면" items (games, extra cards), never auto-started.
4. No due cards? Minimum becomes "새 카드 5장" or one game round.

"Minimum done = day done" is literal: the done screen never says "but you could do more".

### Streak rules: weekly target with emergency reserves

- **Weekly target, not a daily streak.** Naim picks study days (default Mon/Wed/Thu + Sat). The week succeeds at **4 days** with the minimum done. Non-study days never count against them.
- **2 쉼표 (rest tokens) per week, no rollover.** Using one on a planned study day keeps the week on track. Tokens reset Monday, which matches "missed days don't carry over".
- **The counter is "주 연속" (consecutive successful weeks)**, shown small. A missed week is never shown as a broken red streak. The display simply says "이번 주 새로 시작".
- **No catch-up debt.** Missed cards are not piled onto tomorrow. The due queue is capped (e.g. 30) and the rest stay due quietly.

### Evidence behind these choices
- **Slack with a small cost beats rigid goals.** In Sharif & Shu's step-goal field study, participants given a 7-day goal with 2 weekly "emergency skips" reached their goals up to 40% more often than easy (5-day) or hard (7-day) groups. They also rebounded more after a miss (55% vs 37% for hard). The authors credit the felt cost of spending a reserve (UCLA Anderson Review; JMR 2017 citation via EconBiz). → Limited 쉼표 tokens, not unlimited freezes.
- **Highlighting a broken streak hurts persistence, more so with self-blame; repair softens it.** Barasch & Silverman (Journal of Consumer Research) ran seven experiments with 4,000+ participants. A highlighted intact streak raised repetition. A highlighted broken streak lowered it, more strongly when people blamed themselves, and offering repair reduced the harm (INSEAD Knowledge). → Never display a broken streak. Frame resets as neutral.
- **One missed day barely matters for habit formation; many misses add up.** Lally et al. (2010) found a single missed opportunity had little effect on automaticity gains, but repeated misses lowered the plateau. Average time to automaticity was 66 days, range 18 to a predicted 254 (BPS Research Digest). → A rest token costs nothing in learning terms. A study-day *routine* (same time, same trigger) is what to protect.
- **Loss aversion is a double-edged lever.** Duolingo says streaks work partly through loss aversion. It reports gains from letting learners hold up to 2 freezes (+0.38% daily actives) and cites the Penn/UCLA slack research. These are Duolingo's own unverified numbers (Duolingo blog). → Use loss aversion gently: show "이번 주 2/4" progress (approach framing), not "streak about to die" (threat framing).

---

## 3. Mini-games

All games are short (≤3 min), work with one thumb, and write results to a per-concept **mastery score** (0–100). Mastery comes from card ratings (spaced-repetition stability) plus game accuracy over a sliding window of recent attempts, weighting delayed correct answers above same-session ones. Goal progress ("SAA 42%") = share of the goal's concepts at mastery ≥ 70, weighted by exam-domain weight. A wrong game answer schedules the related card sooner. It never subtracts points.

Interleaving is the default across games. Rohrer's classroom studies found mixed practice beat blocked practice on delayed tests. The mechanism is that learners must first pick which strategy fits, which trains discrimination between look-alike problems (Scientific American; IES award page). The same source warns that interleaving feels harder and works best once the basics are familiar. → Games unlock interleaved mode after a short blocked warm-up.

Gamification in general: Sailer & Homner's meta-analysis found small positive effects on cognitive (g = .49), motivational (g = .36) and behavioural (g = .25) outcomes. Only the cognitive effect held up in high-rigour studies. Game fiction and social interaction moderated the behavioural effect (search abstracts of the paper). → Keep points and badges minimal. Spend effort on good feedback and light framing (e.g. a "packet" travelling), not on leaderboards. There is one learner anyway.

### 3.1 CIDR/subnet challenge
- **Goal:** fast, correct subnet arithmetic under AWS rules.
- **Rules:** a prompt card such as "VPC 10.0.0.0/16을 /24로 나누면 서브넷 몇 개? 각 서브넷에서 쓸 수 있는 IP는?" Number keypad input. 5 prompts per round.
- **Facts the game encodes (verified):**
  - A /n IPv4 prefix is a power-of-two block. RFC 4632's table lists /24 = 256 addresses and /16 = 65,536, so a block holds 2^(32−n).
  - AWS subnets may be /16 to /28. In every subnet the **first four and the last address are reserved** (network, VPC router, DNS at base+2, future use, broadcast) (AWS VPC docs).
  - Worked answer: /16 → /24 gives 2^(24−16) = **256 subnets**, each 256 − 5 = **251 usable** IPs. A /28 gives 16 − 5 = 11.
- **Exam skill:** sizing subnets for multi-AZ designs (SAA Domain 2/3), and networking fundamentals, which is Naim's gap.
- **Data:** generated procedurally. Templates: `count_subnets(parent, child)`, `usable(prefix)`, `fits?(hosts, prefix)`, `which_range(ip, cidr)`. The explanation is computed, not hand-written.
- **Difficulty curve:** L1 /24 only → L2 /20–/28 → L3 "필요 호스트 500개, 가장 작은 서브넷은?" → L4 non-octet boundaries (10.0.16.0/20 ranges) → L5 overlap detection between two CIDRs.
- **Feed:** concepts `cidr`, `aws-reserved-ips`, `subnet-sizing`.

### 3.2 "Pick the AWS service" scenario cards
- **Goal:** discriminate look-alike services from requirement keywords.
- **Rules:** a scenario of 1–3 sentences ("수 밀리초 지연, 키-값, 서버리스") and 4 service chips. After answering, the reveal highlights the **deciding phrase** and says why each distractor fails, in one line each.
- **Exam skill:** matches SAA's format. The exam guide describes multiple choice with plausible distractors and multiple response with two or more correct out of five or more options. Later levels add "2개 고르기".
- **Data:** `scenario{text, answer[], distractors[{id, why_not}], deciding_phrase, domain, concept_ids}`. Hand-written, with each `why_not` linked to an AWS doc URL.
- **Difficulty:** L1 blocked by family (storage only) → L2 interleaved across families → L3 confusable pairs on purpose (SQS/SNS, EBS/EFS, Gateway/Interface endpoint) → L4 multiple response + cost/resilience trade-offs.
- **Feed:** each `concept_id`. Confusable-pair misses create a "헷갈리는 짝" card.

### 3.3 Security Group vs NACL: "통과? 차단?"
- **Goal:** predict whether a packet reaches the instance, and the return path.
- **Rules:** a diagram card shows Internet → NACL (subnet) → SG (instance) with 3–5 rules each. The player taps **통과 / 차단**, then taps *where* it stopped.
- **Facts encoded (verified, AWS VPC docs):**
  - SG works at instance level, allows only, evaluates all rules, and is **stateful**: responses to allowed traffic are allowed regardless of the rules in the other direction.
  - NACL works at subnet level, allows and denies, evaluates **lowest-numbered rule first** and stops at the first match, ends in a non-deletable `*` deny, and is **stateless**: return traffic needs its own rule.
  - Ephemeral ports depend on the client: many Linux kernels use 32768–61000, NAT gateway, ELB and Lambda use 1024–65535, Windows Server 2008+ uses 49152–65535.
- **Exam skill:** SAA Domain 1 (secure architectures). The classic trap is a forgotten outbound ephemeral-port rule on the NACL.
- **Data:** `{nacl_in[], nacl_out[], sg_in[], sg_out[], packet{dir, proto, port, src}, answer{verdict, stop_at}}`. An evaluator function computes the answer, so new puzzles are safe to generate.
- **Difficulty:** L1 SG only → L2 NACL ordering (a deny at #90 beats an allow at #100) → L3 return traffic / ephemeral ports → L4 both layers + "어떤 규칙 하나를 추가하면 통과?" (fix-it mode).
- **Feed:** `sg-stateful`, `nacl-stateless`, `nacl-rule-order`, `ephemeral-ports`.

### 3.4 Packet trip: DNS → TCP → TLS → HTTP
- **Goal:** build a mental model of what happens when you open `https://…`.
- **Rules:** mode A: drag (or tap in order) shuffled step cards into sequence. Mode B, "다음 패킷은?": the trip pauses and the player picks the next message from 3.
- **Facts encoded (verified):** TCP opens with the three-way handshake SYN → SYN-ACK → ACK (RFC 9293 §3.5). The TLS 1.3 full handshake is ClientHello → ServerHello (everything after it encrypted) → EncryptedExtensions, Certificate, CertificateVerify, Finished from the server → client Finished. The client must not send application data before its Finished, except 0-RTT early data (RFC 8446 §2). DNS resolution precedes all of it.
- **Exam skill:** interview CS ("주소창에 URL 치면?") and 정보처리기사 networking. Supports SAA reasoning about ALB/CloudFront TLS termination.
- **Data:** ordered step list with `{id, label, layer, who→whom, explanation, rfc_ref}`.
- **Difficulty:** L1 4 big stages → L2 TCP + TLS messages → L3 "생략 가능한 단계는?" (connection reuse, 0-RTT) → L4 **teach-back**: draw the sequence on paper, then self-check against the reveal.
- **Feed:** `dns-resolution`, `tcp-handshake`, `tls13-handshake`, `http-request`.

### 3.5 IAM "허용될까?" (own idea)
- **Rules:** a request (principal, action, resource) plus 1–3 small policy snippets → **허용 / 거부** + a reason chip.
- **Facts encoded (verified, IAM docs):** every request is implicitly denied by default (the root user excepted), access needs an explicit Allow, and **an explicit Deny overrides any Allow**. Within one account, identity- and resource-based policies form a union. Permissions boundaries and SCPs intersect.
- **Exam skill:** SAA Domain 1 (30%, the largest domain).
- **Difficulty:** L1 implicit deny vs allow → L2 explicit deny wins → L3 boundary/SCP intersections. Exotic cross-account and session cases are excluded until verified separately.

### 3.6 SQL output prediction (SQLD, own idea)
Show a tiny table (≤6 rows) and a query. The player picks the result set or the row count (NULL in `COUNT(*)` vs `COUNT(col)`, `GROUP BY`/`HAVING`, outer joins). This is a **reading** quiz with explained answers, distinct from Saturday coding practice. Coding-practice items in the app show only the problem, a timer and a self-review checklist. **The app never stores or shows solutions to them.**

### Build first (SAA weeks 1–4)
1. **CIDR challenge.** Procedural, so no content bottleneck. Hits the networking gap. Verified math.
2. **SG vs NACL.** Evaluator-driven, a high-yield Domain 1 trap, and it reuses the CIDR engine for source matching.
3. **Pick the service.** Directly mirrors the exam format, and content grows with each week's topics.

Packet trip comes next (interview/정처기). IAM comes when IAM week arrives.

---

## 4. Mock tests per goal

**SAA-C03 (verified):** **65 questions, 130 minutes**: 50 scored and 15 unscored that are not identified. Questions are multiple choice (1 of 4) or multiple response (≥2 of ≥5). Unanswered = wrong, with no guessing penalty. Scaled score 100–1,000, pass 720, compensatory scoring. Domains: Secure 30% · Resilient 26% · High-Performing 24% · Cost-Optimized 20%. Korean is an available exam language.

App modes:
- **실전 모드:** 65 Qs, 130:00 timer, domain mix in exam weights, flag-for-review, no feedback until submit. The app shows **"예상 정답률"** (raw % correct), *not* a fake scaled score, since AWS does not publish the conversion.
- **짧은 모드:** 15 Qs / 30 min for a weeknight.
- **정처기 / SQLD:** same shell with goal-specific blueprint config. Question counts, time and pass rules **must be checked against Q-Net and the 데이터자격검정 site before shipping**. Not asserted here.

**Review screen**
```
┌──────────────────────────────┐
│ 결과 41/65 (63%)  · 82분      │
│ 도메인별  보안 ▓▓▓░ 58%       │
│           복원력 ▓▓▓▓ 71% ... │
├──────────────────────────────┤
│ 다시 볼 개념 (틀린 순)         │
│ 1. NACL 규칙 순서  2문제 ✕    │
│ 2. S3 스토리지 클래스 ...      │
│ [이 개념들 카드로 복습 ▶]      │
├──────────────────────────────┤
│ Q12 ✕ 내 답 B · 정답 D        │
│  왜 D: …(근거 문장 강조)       │
│  왜 B가 아닌가: …              │
│  ⚑ 찍어서 맞춤? [예]           │
└──────────────────────────────┘
```
Every option, right or wrong, carries a one-line "왜". A "찍어서 맞춤" toggle on correct answers keeps lucky guesses out of mastery. The weak-concept list feeds straight into the next minimum.

---

## 5. Microcopy (warm, short, no shaming)

| Moment | String |
|---|---|
| Home, nothing done yet | 오늘의 미니멈부터 가볍게 해 볼까요? |
| Minimum done | 오늘 할 일 끝! 여기서 멈춰도 충분해요. |
| Optional extra | 더 하고 싶다면 하나만 골라 보세요. |
| Correct | 맞아요. / 정확해요. |
| Correct, slow | 맞아요. 다음엔 더 빨리 떠오를 거예요. |
| Wrong | 아쉬워요. 이 부분은 내일 다시 나와요. |
| Wrong, confusable pair | SG랑 NACL, 많이 헷갈리는 짝이에요. 차이 한 줄 볼까요? |
| Rest token used | 쉼표 하나 썼어요. 이번 주 목표는 그대로예요. |
| New week after a miss | 이번 주 새로 시작해요. |
| Back after days away | 다시 왔네요. 밀린 건 신경 쓰지 말고 10장만 해요. |
| Teach-back prompt | 친구한테 설명하듯 세 줄로 적어 볼까요? |
| Drawing prompt | 종이에 그려 보고, 다 그리면 비교해요. |
| Mock test submitted | 수고했어요. 틀린 문제가 제일 좋은 교재예요. |
| Coding day | 오늘은 직접 푸는 날. 힌트 대신 체크리스트만 드려요. |

Banned: "스트릭이 끊겼어요", "놓쳤어요", countdown threats, red Xs bigger than the content, comparisons with other people.

---

## 6. Accessibility and one-hand use

- **Thumb zone:** every primary action sits in the lower 40% of the screen. Nav tabs and answer buttons go at the bottom. Destructive or rare actions (그만, settings) go top-right.
- **Target size:** ≥ **44×44 CSS px** for answer and rating buttons (WCAG 2.5.5 Enhanced), and never below 24×24 (WCAG 2.5.8 AA minimum).
- **No drag required:** Packet trip ordering also works by tapping cards in sequence. Concept map has a list view.
- **Swipe is optional:** card ratings are buttons. Swipes may be an alias only.
- **Colour is never the only signal:** right/wrong also uses ✓/✕ and text. Mastery bands show a number.
- **Text:** respect system font size. Korean body ≥16 px, line height ~1.6. Dark mode follows the OS.
- **Motion:** honour `prefers-reduced-motion`. The packet animation becomes a step list.
- **Offline-first:** the subway has dead zones. The static site caches content and keeps progress in localStorage, with JSON export/import in Settings.
- **Interrupt-safe:** state saves after every answer, so the app resumes exactly where it was after a stop or a call.
- **Screen readers:** semantic buttons, `aria-live` for feedback lines, and alt text on every diagram ("인터넷 → NACL → SG → EC2 순서").

---

## Sources

Motivation, habits, learning
- Sharif & Shu emergency-reserve research summary, UCLA Anderson Review: https://anderson-review.ucla.edu/emergency-reserves/
- Sharif & Shu (2017), JMR 54(3), bibliographic record: https://www.econbiz.de/Record/the-benefits-of-emergency-reserves-greater-preference-and-persistence-for-goals-that-have-slack-with-a-cost-sharif-marissa/10011697492
- Barasch & Silverman, "On or Off Track: How (Broken) Streaks Affect Consumer Decisions", INSEAD Knowledge: https://knowledge.insead.edu/marketing/consumer-streaks-are-motivating-key-keeping-them-alive
- Lally et al. (2010) summary, BPS Research Digest: https://bps.org.uk/research-digest/how-form-habit
- Duolingo, how the streak builds habit (company claims): https://blog.duolingo.com/how-duolingo-streak-builds-habit
- Interleaving effect overview incl. Rohrer studies, Scientific American: https://www.scientificamerican.com/article/the-interleaving-effect-mixing-it-up-boosts-learning/
- IES, Interleaved Mathematics Practice award: https://ies.ed.gov/use-work/awards/interleaved-mathematics-practice
- Sailer & Homner (2020), The Gamification of Learning: a Meta-analysis (figures from search abstracts; full text not fetched): https://link.springer.com/article/10.1007/s10648-019-09498-w · https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056

Exam and technical facts
- AWS SAA-C03 exam guide: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html
- AWS SAA certification page (65 Qs, 130 min, languages): https://aws.amazon.com/certification/certified-solutions-architect-associate/
- AWS VPC subnet sizing / reserved IPs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS SG vs NACL comparison: https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html
- AWS security groups: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html
- AWS network ACLs: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html
- AWS custom NACLs & ephemeral ports: https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html
- AWS IAM policy evaluation logic: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html · https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- RFC 4632 (CIDR): https://www.rfc-editor.org/rfc/rfc4632#section-3.1
- RFC 9293 (TCP): https://www.rfc-editor.org/rfc/rfc9293#section-3.5
- RFC 8446 (TLS 1.3): https://www.rfc-editor.org/rfc/rfc8446#section-2
- WCAG 2.2 Target Size (Minimum) understanding doc: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
