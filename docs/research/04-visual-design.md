# 04 — Visual design: concept-page template, diagrams, visual language

Status: research proposal (2026-12-31). Every claim about tools, licences or learning principles cites a source fetched in this run (see **Sources**). Where a fetch failed or did not answer, this says so.

---

## 1. Concept-page template

### 1.1 Why this order (Mayer's multimedia principles)

Dartmouth's summary of Mayer's 12 principles [S1] and the 2021 review by Castro-Alonso et al. [S2] give the rules that shape this template:

| Principle | What it says | How the template uses it |
|---|---|---|
| Multimedia | Words plus visuals beat words alone [S1] | **Diagram first.** Every page opens with a picture |
| Pre-training | People learn better when they know the main concepts and terms first [S1] | "한 줄 요약" and the keyword chips sit above the body. Unknown terms link to keyword cards |
| Segmenting | User-paced segments beat one continuous unit; breaks go at natural idea boundaries [S1][S2] | Processes use a **step-through** component with Next/Prev, not an autoplay animation |
| Signaling | Cue the important parts, e.g. colour, zoom, or dimming everything else [S2] | The active step is highlighted and the rest is dimmed. Exam traps get a coloured box |
| Spatial contiguity | Put matching words and images close together [S1][S2] | Each step's caption sits **directly under** the diagram, never in a separate paragraph |
| Coherence / redundancy | Leave out extra material; don't repeat the same words in several channels [S1][S2] | "CS under the hood" and the trivia are folded away (`<details>`) so the main path stays short |
| Generative processing (learner-managed) | Learners pick out, organise and connect the material themselves [S2] | Recall questions with reveal, plus "Draw it yourself" (§5) |

Modality, voice and image [S1] are about narration. A text-first site leaves them out on purpose.

### 1.2 Blocks, top to bottom

`R` = required, `O` = optional.

1. **Header** (R): title `DNS 해석(DNS resolution)`, goal tags (`SAA` `정처기` `SQLD` `면접`), and an estimated reading time.
2. **한 줄 요약** (O, strongly recommended): one sentence of 40 Korean characters or fewer. This is the pre-training hook.
3. **Diagram** (R): a static Mermaid diagram, or a step-through for processes (§3).
4. **쉬운 설명(plain explanation)** (R): 3–6 short paragraphs. The first use of a term is `서브넷(subnet)` and links to its keyword card.
5. **비유(analogy)** (O): always paired with **"비유의 한계(limit)"**, one line saying where the analogy stops working.
6. **흔한 오해(misconception)** (O): `❌ 오해 → ✅ 실제`, with a source.
7. **CS under the hood** (R, collapsed): protocol fields, RFC section numbers, packet layout (a Mermaid `packet` diagram).
8. **시험 함정(exam traps)** (R): one box per goal tag the page carries. Tags that don't apply are left out, never left empty.
9. **코드 / CLI** (R): runnable snippets (`dig`, `aws ...`, SQL), with expected output trimmed.
10. **직접 해보기(try it)** (O): a 5-minute hands-on task.
11. **그려보기(draw it yourself)** (O, strongly recommended for architecture topics) (§5).
12. **복습 질문(recall)** (R): 5 or more questions, each in its own `<details>` reveal.
13. **키워드 카드** (R): linked cards (term, one-line definition, link).
14. **이어서 볼 개념** (O): 2–4 next pages.
15. **출처(sources)** (R): URLs, RFC section numbers.

Chunking rule: one idea per screen-height on mobile. Any section longer than about 300 Korean characters gets split or folded.

---

## 2. Diagram strategy

### 2.1 Findings

- **Mermaid version:** GitHub Releases marks `mermaid@13.0.0` as Latest, dated 16 Dec [S3].
- **Flowchart and sequence diagrams:** both are core diagram types. Sequence diagrams support `participant X as Y`, `autonumber`, `rect rgb()` highlight blocks, `Note over`, activations (`+`/`-`) and dotted reply arrows `-->>` [S4].
- **Architecture:** from v13 the keyword is `architecture`, and `architecture-beta` still works as an alias. The diagram type has been documented since v11.1.0. Built-in icons are `cloud`, `database`, `disk`, `internet` and `server`. You can register more icon packs (for example Iconify, written as `logos:aws-lambda`). The docs warn about known layout issues: overlapping siblings (#6120), and `randomize: false` not guaranteeing the same output twice [S5].
- **Packet:** `packet` keyword, v11.0.0+. Fields are written as `+<bits>: "label"` or `start-end: "label"` [S6]. This suits the TCP, UDP and DNS header boxes in "CS under the hood".
- **Themes and dark mode:** themes include `default`, `dark`, `neutral`, `forest` and `base`. There is also `auto`, which follows `prefers-color-scheme`. You customise colours through `themeVariables` on `base`, using hex colours [S7].
- **Build-time option: rehype-mermaid** [S8]. Strategies:
  - `inline-svg` (default): no dark mode.
  - `img-svg` / `img-png`: support a `dark` option, which renders a `<picture>` with both variants.
  - `pre-mermaid`: renders client-side.
  - It needs Playwright and Chromium to render in Node.
  - Its README does not mention Astro, but it works with MDX.
- **Client-side option: astro-mermaid** [S9]. It turns code blocks into `<pre class="mermaid">` at build time and renders them in the browser ("100% client-side"). `autoTheme` follows `data-theme` on `<html>`/`<body>`. It supports icon packs and Astro 4–7.

### 2.2 AWS Architecture Icons: licence

- The icons page says: "We allow customers and partners to use these toolkits and assets to create architecture diagrams". Whitepapers, presentations, data sheets and posters are named as uses. **No licence text or FAQ was visible on the page** [S10].
- The AWS Trademark Guidelines bar changes to logos (proportion, colour, adding or removing elements), implied endorsement, and putting AWS marks into your own logos or names. Section 15 says AWS "in most cases" does not license its content for third-party publications, with limited fair use for educational or non-profit purposes. They don't mention architecture icons directly [S11].
- A search did not turn up AWS's own answer on whether the icons may be changed or redistributed. The re:Post thread on training use returned 403 [S12].

**Reading (not legal advice):** drawing diagrams with the official icons, unmodified, fits the stated use. Committing the raw icon pack to a public repo, recolouring the icons for dark mode, or re-hosting them as an Iconify pack is **not clearly covered**. The licence of the third-party `logos:` Iconify pack was **not verified**.

### 2.3 Recommendation

**Primary: Mermaid 13, rendered at build time with `rehype-mermaid` using `strategy: 'img-svg'` and `dark: true`.**
- You get static SVGs and zero client JavaScript. That suits a subway connection and GitHub Pages.
- The `<picture>` element gives real light/dark variants [S8].
- Use `theme: base` with our own `themeVariables`, so the goal-tag colours (§4) carry into the diagrams [S7].

**Fallback 1:** if Playwright in CI is a problem, use `astro-mermaid` (client-side, `autoTheme`) [S9].

**Fallback 2: hand-made SVG** in `src/diagrams/*.svg` for the few diagrams Mermaid lays out badly. Expect this for VPC/subnet/IGW/NAT, given the architecture layout caveats [S5]. Colour them with `currentColor` and CSS variables so they follow the theme.

**Custom component:** only the step-through (§3). It takes Mermaid or SVG as its base layer.

**AWS icons:** draw architecture with plain boxes and text labels (`IGW`, `NAT GW`, `ALB`), plus Mermaid's built-in `cloud`/`server`/`database`/`internet` icons. Don't commit the AWS icon pack. If an official icon is ever needed, use it unmodified, never recolour it, and add a note that marks belong to AWS. Open action for Naim: read the terms file that ships inside the icon download zip before using any official icons.

---

## 3. Step-through component spec

Purpose: user-paced segmenting with signaling [S1][S2], for DNS resolution, the TCP handshake, the TLS 1.3 handshake, HTTP request/response, and routing through IGW/NAT.

### 3.1 Data format (`*.steps.json` or MDX frontmatter)

```ts
type StepThrough = {
  id: string;                  // "dns-resolution"
  title: string;
  base: { kind: "svg"; src: string } | { kind: "mermaid"; code: string };
  nodes: { id: string; label: string }[];   // ids must exist in the base as data-node="..."
  edges: { id: string; from: string; to: string; label?: string }[]; // data-edge="..."
  steps: {
    caption: string;           // Korean, ≤ 120 chars, English term in brackets
    highlight: { nodes?: string[]; edges?: string[] };
    detail?: string;           // optional "under the hood" line, collapsed
    source?: string;           // URL / RFC section for this step's claim
  }[];
};
```

### 3.2 Behaviour

- Elements that aren't highlighted get `opacity: .25`. Highlighted ones get the accent stroke. This is the "dimming" cue in [S2].
- The caption is rendered **under** the diagram, in the same card (spatial contiguity [S1]).
- Controls: `◀ 이전` / `다음 ▶` buttons of at least 44×44 CSS px, sitting in the bottom thumb zone [S13]. Swipe left/right also works. The counter reads `3 / 8`. A "전체 보기" toggle shows every step as a numbered list, which is also the no-JS and print fallback.
- No autoplay. A step changes only when Naim taps.
- The caption region is `aria-live="polite"`, and arrow keys work on desktop.
- `prefers-reduced-motion`: no transitions, only instant state changes.
- Mermaid base: a build step adds `data-node`/`data-edge` attributes by matching participant and message order. Hand SVG: the author adds the attributes by hand.

---

## 4. Visual language

### 4.1 Goal-tag colours

Each tag is a pill: a tinted background, dark text, **and** a text label, so the meaning never rests on colour alone.

| Tag | Hue | Light: bg / text | Dark: bg / text |
|---|---|---|---|
| SAA | orange | `#FFF1E0` / `#8A3B00` | `#3A2410` / `#FFC58A` |
| 정처기 | blue | `#E6F0FF` / `#0B4AA8` | `#0F2440` / `#9CC3FF` |
| SQLD | green | `#E5F6EC` / `#146C3A` | `#0F2E1D` / `#8FE0AE` |
| 면접 | purple | `#F1EAFE` / `#5B2DA8` | `#24183D` / `#C9B0FF` |

These are candidate values. **Contrast was not measured in this run.** The rule they must meet is WCAG 2.2 SC 1.4.3: at least 4.5:1 for normal text, and 3:1 for large text (about 24px, or 18.5px bold) [S14]. Check each pair with a contrast checker in CI (for example axe) before adopting them. Diagram strokes and step highlights should also stay clearly visible against both backgrounds.

### 4.2 Light/dark

Use CSS variables on `:root` and on `[data-theme="dark"]`. The default follows `prefers-color-scheme`, with a manual toggle. Mermaid SVGs come in both variants via `<picture>` [S8]. Hand SVGs use `currentColor`.

### 4.3 Korean typography

- **Pretendard** is under the SIL Open Font License. Commercial use, modification and redistribution are allowed. The one exception is selling the font on its own [S15].
- Load it through the jsDelivr **dynamic subset** [S15], so only the glyphs a page uses are downloaded. The repo's examples reference v1.3.9.
- Body text 17px, line-height 1.7, `word-break: keep-all`.
- Code font: the system monospace stack. No licence check is needed.

### 4.4 Mobile-first, one hand

- Single column, max width 680px.
- Sticky bottom bar with `이전 개념 · 목차 · 다음 개념`.
- WCAG 2.2 SC 2.5.8 requires targets of at least 24×24 CSS px. The 44×44 enhanced size [S13] is used for every primary control.
- Diagrams fit the width. Tap a diagram to open it full-screen with pinch-zoom.
- Every `<details>` opens with one tap and keeps its state in `localStorage`.

---

## 5. "Draw it yourself" (그려보기)

The learner does the generative work: selecting, organising and connecting the material themselves [S2]. Drawing-specific review papers were found by search, but their full text could not be fetched in this run, so no effect claims are made here.

Block spec:

```mdx
<DrawPrompt
  prompt="VPC(10.0.0.0/16) 하나에 퍼블릭 서브넷(public subnet)과 프라이빗 서브넷(private subnet)을 그리고, IGW·NAT 게이트웨이·라우트 테이블(route table)을 연결해 보세요."
  checklist={["IGW는 VPC에 붙는다", "퍼블릭 RT에 0.0.0.0/0 → IGW", "NAT GW는 퍼블릭 서브넷에", "프라이빗 RT에 0.0.0.0/0 → NAT"]}
  answer="/diagrams/vpc-public-private.svg"
/>
```

How it works:
1. Show the prompt and a blank area. The default is "종이에 그리세요" (draw on paper). An optional `<canvas>` lets Naim draw with a finger.
2. Hide the answer until "정답 보기" is tapped.
3. Show a self-check checklist. Naim ticks what they drew correctly, and the score is stored locally.
4. The page goes into a "다시 그리기" (draw again) queue for spaced review.

Note: the VPC checklist items above are a placeholder. Verify each one against AWS VPC docs before publishing.

---

## 6. Worked example: DNS 해석(DNS resolution)

Every fact below is from RFC 1034 [S16], RFC 1035 [S17], RFC 9499/8499 terminology [S18][S19] or AWS Route 53 docs [S20]. Cloudflare Learning Center returned HTTP 403 in this run and is **not** used.

### 6.1 Headings

```
# DNS 해석(DNS resolution)            [SAA] [정처기] [면접]
## 한 줄 요약
## 그림으로 보기            ← step-through + sequence diagram
## 쉬운 설명
## 비유와 그 한계
## 흔한 오해
## CS under the hood        ← header fields, packet diagram, RFC §
## 시험 함정
## dig 로 직접 보기
## 그려보기
## 복습 질문
## 키워드 카드              ← 리졸버(resolver), 권한 서버(authoritative server), 위임(delegation), TTL, 레코드 타입
## 이어서 볼 개념           ← TCP vs UDP, Route 53 라우팅 정책, HTTP 요청 흐름
## 출처
```

**한 줄 요약:** 스텁 리졸버(stub resolver)가 재귀 리졸버(recursive resolver)에게 "답을 끝까지 찾아 달라"고 맡기고, 재귀 리졸버는 루트부터 위임(referral)을 따라 내려가 권한 서버(authoritative server)의 답을 받아 TTL 동안 캐시한다.

**비유:** 안내 데스크 직원이 "그건 3층에 물어보세요" 같은 안내(referral)를 따라 층마다 찾아가서 담당자 답을 받아다 준다. **한계:** 실제로는 직원이 캐시를 갖고 있어서, 대부분은 층을 돌지 않고 바로 답한다. 그리고 그 답에는 유효기간(TTL)이 붙어 있다.

**흔한 오해:** ❌ "루트 서버가 모든 도메인의 IP를 안다" → ✅ 루트는 더 가까운 서버로 가는 **위임(referral)**을 준다. 위임은 영역 경계(zone cut)의 NS 레코드로 표현된다 [S16 §4.2.1, §4.3.1].

### 6.2 Mermaid sequence diagram

```mermaid
sequenceDiagram
    autonumber
    participant S as 스텁 리졸버(stub)
    participant R as 재귀 리졸버(recursive)
    participant Root as 루트 서버(root)
    participant TLD as com. 네임서버
    participant A as 권한 서버(example.com)
    S->>+R: www.example.com A? (RD=1)
    Note over R: 캐시에 있으면 바로 응답 (TTL 이내)
    rect rgb(230, 240, 255)
    R->>Root: www.example.com A? (RD=0)
    Root-->>R: 위임(referral): com. NS
    R->>TLD: www.example.com A?
    TLD-->>R: 위임(referral): example.com NS (+glue)
    R->>A: www.example.com A?
    A-->>R: 답(answer), AA=1, TTL
    end
    Note over R: TTL 동안 캐시
    R-->>-S: 답(answer), RA=1
```

The `rect` block marks the iterative part [S4]. The grounding for each arrow is in the step data below.

### 6.3 Step-through data

```json
{
  "id": "dns-resolution",
  "title": "DNS 해석(DNS resolution)",
  "base": { "kind": "svg", "src": "/diagrams/dns-resolution.svg" },
  "nodes": [
    {"id":"stub","label":"스텁 리졸버"}, {"id":"rec","label":"재귀 리졸버"},
    {"id":"root","label":"루트"}, {"id":"tld","label":"com. 네임서버"},
    {"id":"auth","label":"권한 서버"}
  ],
  "edges": [
    {"id":"q1","from":"stub","to":"rec"}, {"id":"q2","from":"rec","to":"root"},
    {"id":"q3","from":"rec","to":"tld"}, {"id":"q4","from":"rec","to":"auth"},
    {"id":"a1","from":"rec","to":"stub"}
  ],
  "steps": [
    {"caption":"앱이 www.example.com 의 주소가 필요하다. 스텁 리졸버(stub resolver)는 혼자 해석하지 못하고 재귀 리졸버에게 맡긴다.","highlight":{"nodes":["stub"]},"source":"RFC 9499 (stub resolver); RFC 1034 §5.3.1"},
    {"caption":"질의에 RD(recursion desired)=1 을 켜서 '끝까지 찾아 달라'고 요청한다. 보통 UDP 53번 포트로 보낸다.","highlight":{"edges":["q1"]},"detail":"RFC 1035 §4.2: UDP·TCP 모두 53번 포트","source":"RFC 1034 §4.3.1; RFC 1035 §4.2"},
    {"caption":"재귀 리졸버는 먼저 캐시를 본다. TTL 이 남은 레코드가 있으면 바로 답한다.","highlight":{"nodes":["rec"]},"source":"RFC 1034 §3.6"},
    {"caption":"캐시에 없으면 루트 서버에 묻는다. 루트는 답 대신 더 가까운 서버로 가는 위임(referral), 즉 com. 의 NS 레코드를 준다.","highlight":{"nodes":["root"],"edges":["q2"]},"source":"RFC 1034 §4.3.1, §5.3.1"},
    {"caption":"com. 네임서버도 위임을 준다: example.com 의 NS. 네임서버가 그 영역 안에 있으면 주소를 알려 주는 글루(glue) 레코드가 함께 온다.","highlight":{"nodes":["tld"],"edges":["q3"]},"source":"RFC 1034 §4.2.1"},
    {"caption":"example.com 의 권한 서버(authoritative server)는 자기 영역(zone)을 직접 알기 때문에 답을 준다. 응답에 AA=1 이 켜진다.","highlight":{"nodes":["auth"],"edges":["q4"]},"source":"RFC 9499 (authoritative server); RFC 1035 §4.1.1"},
    {"caption":"재귀 리졸버는 답을 TTL 초 동안 캐시한다. TTL 은 32비트 값이고, 그 영역 관리자가 정한다.","highlight":{"nodes":["rec"]},"source":"RFC 1034 §3.6; RFC 1035 §4.1.3"},
    {"caption":"스텁에게 최종 답을 돌려준다. 재귀 응답에는 위임 없이 답이나 오류만 들어 있고, RA=1 이다.","highlight":{"edges":["a1"],"nodes":["stub"]},"source":"RFC 1034 §4.3.1"}
  ]
}
```

### 6.4 CS under the hood (content outline)

- **Header** [S17 §4.1.1]: ID 16 bits; QR, AA, TC, RD, RA 1 bit each; OPCODE 4; Z 3; RCODE 4; QD/AN/NS/ARCOUNT 16 bits each. Render it with `packet`:

```mermaid
packet
+16: "ID"
+1: "QR"
+4: "OPCODE"
+1: "AA"
+1: "TC"
+1: "RD"
+1: "RA"
+3: "Z"
+4: "RCODE"
+16: "QDCOUNT"
+16: "ANCOUNT"
+16: "NSCOUNT"
+16: "ARCOUNT"
```

- **UDP and TCP:** RFC 1035 limits UDP messages to 512 bytes. Longer messages are truncated and the TC bit is set. TCP messages carry a 2-byte length prefix [S17 §4.2.1–4.2.2]. Later extensions to this limit exist but were not verified in this run, so leave them out or add a source first.
- **Type codes:** A=1, NS=2, CNAME=5, SOA=6, MX=15, TXT=16 [S17 §3.2.2].
- **Every zone on at least two servers** [S16 §4.1].

### 6.5 Exam traps

> **[SAA] 함정**
> - 도메인 꼭대기(zone apex, `example.com`)에는 CNAME 을 만들 수 없다. Route 53 **별칭(alias)** 레코드는 만들 수 있다 [S20].
> - AWS 리소스를 가리키는 alias 질의는 **무료**다. CNAME 질의는 요금이 붙는다 [S20].
> - AWS 리소스를 가리키는 alias 레코드는 TTL 을 직접 정할 수 없다. 리소스의 기본 TTL 을 쓴다 [S20].
> - `dig` 결과에서 alias 는 CNAME 이 아니라 A/AAAA 로 보인다 [S20].

> **[정처기] 함정**
> - DNS 는 UDP **와** TCP 를 모두 쓴다. 둘 다 53번 포트다 [S17 §4.2]. "UDP 만 쓴다"는 보기는 틀렸다.
> - 레코드 타입 짝짓기: MX=메일 교환, CNAME=별칭(canonical name), NS=권한 네임서버, SOA=영역의 시작 [S17 §3.2.2].

> **[면접] 함정**
> - "재귀 질의 vs 반복 질의": 재귀 응답에는 답이나 오류만 있고 위임은 없다. 반복(iterative) 모드는 위임을 돌려준다 [S16 §4.3.1][S18].
> - "TTL 0 이면?": 캐시하면 안 된다 [S16 §3.6].
> - "응답이 512바이트를 넘으면?": RFC 1035 기준으로 잘리고 TC 비트가 켜진다 [S17 §4.2.1].

(SQLD: there's no trap for this topic, so the box is left out.)

### 6.6 CLI

```bash
dig www.example.com A            # flags: qr rd ra → recursion desired/available
dig +norecurse @a.root-servers.net www.example.com A   # expect a referral (AUTHORITY section: com. NS)
dig +trace www.example.com       # follows root → com. → authoritative
aws route53 list-resource-record-sets --hosted-zone-id <ZONE_ID>   # shows AliasTarget [S20]
```

(Expected outputs should be captured from a real run when the page is written. None are shown here because none were verified in this run.)

### 6.7 Recall questions (each one is a `<details>` reveal)

1. 스텁 리졸버가 질의에 켜는 비트는? 그 응답에서 무엇을 확인하면 재귀 처리가 됐다는 걸 알 수 있나?
   → RD 를 켠다. 응답에 RA 와 RD 가 모두 켜져 있으면 재귀 처리가 된 것이다 [S16 §4.3.1].
2. 루트 서버가 `www.example.com` 의 IP 를 직접 주지 않는다면, 대신 무엇을 주나?
   → 더 가까운 서버로 가는 위임(referral), 즉 NS 레코드 [S16 §4.3.1, §4.2.1].
3. 네임서버가 자기가 맡은 영역 안에 있을 때(`ns1.example.com`), 위임 응답에 꼭 함께 와야 하는 것은?
   → 글루(glue) 레코드(그 네임서버의 주소) [S16 §4.2.1].
4. 응답이 UDP 512바이트를 넘으면 RFC 1035 에서는 무슨 일이 일어나나?
   → 메시지가 잘리고 TC 비트가 켜진다 [S17 §4.2.1].
5. `example.com`(zone apex)을 ALB 로 보내야 한다. CNAME 과 Route 53 alias 중 무엇을 쓰나? 비용 차이는?
   → alias 를 쓴다. apex 에는 CNAME 을 만들 수 없다. AWS 리소스로 가는 alias 질의는 무료다 [S20].
6. TTL 은 누가 정하고, 0 이면 무슨 뜻인가?
   → 데이터가 나온 영역의 관리자가 정한다. 0 은 캐시 금지 [S16 §3.6].

### 6.8 그려보기 prompt

"빈 종이에 스텁·재귀 리졸버·루트·com.·권한 서버 다섯 상자를 그리고, 화살표 8개에 번호와 RD/AA/RA 표시를 붙여 보세요." Then reveal the step-through in "전체 보기" mode.

---

## Sources

- [S1] Dartmouth, "Mayer's 12 Principles of Multimedia Learning": https://services.dartmouth.edu/TDClient/1806/Portal/KB/PrintArticle?ID=171655
- [S2] Castro-Alonso, de Koning, Fiorella & Paas (2021), "Five Strategies for Optimizing Instructional Materials", *Educational Psychology Review* 33(4): https://pmc.ncbi.nlm.nih.gov/articles/PMC7940870/
- [S3] Mermaid releases: https://github.com/mermaid-js/mermaid/releases
- [S4] Mermaid sequence diagrams: https://mermaid.js.org/syntax/sequenceDiagram.html
- [S5] Mermaid architecture diagrams: https://mermaid.js.org/syntax/architecture.html
- [S6] Mermaid packet diagrams: https://mermaid.js.org/syntax/packet.html
- [S7] Mermaid theming: https://mermaid.js.org/config/theming.html
- [S8] rehype-mermaid: https://github.com/remcohaszing/rehype-mermaid
- [S9] astro-mermaid: https://github.com/joesaby/astro-mermaid
- [S10] AWS Architecture Icons: https://aws.amazon.com/architecture/icons/
- [S11] AWS Trademark Guidelines: https://aws.amazon.com/trademark-guidelines/
- [S12] AWS re:Post, icons in training content (HTTP 403, not read): https://repost.aws/questions/QUBQthN4VdQx6VFsiI63Yfsw/usage-of-aws-product-diagrams-for-training-content
- [S13] WCAG 2.2 Understanding SC 2.5.8 Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- [S14] WCAG 2.2 Understanding SC 1.4.3 Contrast (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- [S15] Pretendard (licence, CDN, dynamic subset): https://github.com/orioncactus/pretendard
- [S16] RFC 1034, Domain Names: Concepts and Facilities: https://www.rfc-editor.org/rfc/rfc1034.txt
- [S17] RFC 1035, Domain Names: Implementation and Specification: https://www.rfc-editor.org/rfc/rfc1035.txt
- [S18] RFC 9499, DNS Terminology (BCP 219, obsoletes RFC 8499): https://www.rfc-editor.org/info/rfc9499
- [S19] RFC 8499, DNS Terminology (definitions read from this text): https://www.rfc-editor.org/rfc/rfc8499.txt
- [S20] AWS Route 53, Choosing between alias and non-alias records: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html

Fetch failures in this run: Cloudflare Learning Center (403), npm astro-mermaid page (403), Cambridge Handbook chapter (500), Springer/PSU drawing reviews (auth/403).
