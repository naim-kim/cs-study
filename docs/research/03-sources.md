# 03 — Vetted source catalog

Research run: 2026-12-31. Every source in the main tables was opened in this run (curl and/or WebFetch). "Updated" is what the page itself showed: a revision table, a version string, a `Last-Modified` header or a copyright year. Treat it as "as of 2026-12-31". The machine-readable list is [`03-sources.json`](03-sources.json). Pages cite a source by its `id`.

Two sources could **not** be opened from this network (see [Not verified in this run](#not-verified-in-this-run)). They stay out of the main tables until someone opens them.

Legend for **Free**: `full` = the whole text is free to read online; `partial` = some free material (slides, a sample, a summary), the main work is paid; `no` = paid; `account` = free but needs a sign-in.

---

## 1. AWS (SAA-C03)

### Exam

| id | Title | Publisher | URL | Free | Updated | Licence | Notes |
|---|---|---|---|---|---|---|---|
| `aws-saa-c03-guide` | AWS Certified Solutions Architect – Associate (SAA-C03) exam guide (HTML) | AWS | https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html | full | Guide v1.1, 2026-10-29 (Revisions page) | CC BY-SA 4.0 (docs.aws.amazon.com, per AWS Site Terms) | **Primary syllabus.** 4 domains with weightings (Secure 30 / Resilient 26 / High-Performing 24 / Cost-Optimized 20), 50 scored + 15 unscored questions, scaled 100–1,000, pass 720. Has in-scope / out-of-scope service lists and a Revisions page — re-check that page before each study cycle. |
| `aws-saa-c03-guide-pdf` | SAA-C03 exam guide (PDF) | AWS | https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf | full | `Last-Modified` 2025-02-12 | AWS Site Terms (no open licence on d1.awsstatic.com) | Older than the HTML guide. Use the HTML guide; keep the PDF only as a fallback. |
| `aws-saa-c03-exam-page` | AWS Certified Solutions Architect – Associate (exam page) | AWS | https://aws.amazon.com/certification/certified-solutions-architect-associate/ | full | `Last-Modified` 2026-12-17 | AWS Site Terms (all rights reserved) | Format, price, languages (Korean available), prep steps. Notes service-name changes on the exam and the Italian version retiring after 2026-12-31. |
| `aws-skillbuilder-saa-prep` | Skill Builder — SAA-C03 exam prep category | AWS Training & Certification | https://skillbuilder.aws/category/exam-prep/solutions-architect-associate-SAA-C03 | account | page opens (SPA) | Proprietary | Linked from the exam page. Holds the **Official Practice Question Set** (free with a Skill Builder account; secondary listings found in this run describe it as 20 questions with explanations) and the paid Official Practice Exam. The catalog renders in JavaScript, so the question count was not read on AWS's own page. **Never copy these questions into the repo** — write original ones. |

### Service docs (one entry point per family)

All are on docs.aws.amazon.com, free, updated continuously (`Last-Modified` 2026-12-30 on every page below), and licensed **CC BY-SA 4.0 for text, MIT-0 for code** per the AWS Site Terms (`aws-site-terms`). They are the authority for limits, defaults and feature names; they are reference text, not tutorials.

| id | Title | URL | Topics |
|---|---|---|---|
| `aws-iam-ug` | IAM User Guide — What is IAM? | https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html | users, groups, roles, policies, STS, Organizations SCP links |
| `aws-ec2-ug` | Amazon EC2 User Guide — What is Amazon EC2? | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html | instances, AMIs, EBS, instance store, placement groups, purchase options |
| `aws-ec2-autoscaling-ug` | Amazon EC2 Auto Scaling User Guide | https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html | ASG, scaling policies, lifecycle hooks |
| `aws-vpc-ug` | Amazon VPC User Guide — What is Amazon VPC? | https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html | subnets, route tables, IGW, NAT, SG vs NACL, endpoints, peering, flow logs |
| `aws-s3-ug` | Amazon S3 User Guide — What is Amazon S3? | https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html | storage classes, lifecycle, versioning, replication, encryption, bucket policies |
| `aws-elb-ug` | Elastic Load Balancing User Guide | https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html | ALB / NLB / GWLB, target groups, health checks |
| `aws-rds-ug` | Amazon RDS User Guide | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html | Multi-AZ, read replicas, backups, Aurora links |
| `aws-route53-dg` | Amazon Route 53 Developer Guide | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html | hosted zones, record types, alias, routing policies, health checks |
| `aws-cloudfront-dg` | Amazon CloudFront Developer Guide | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html | edge caching, origins, OAC, cache policies, signed URLs |
| `aws-lambda-dg` | AWS Lambda Developer Guide | https://docs.aws.amazon.com/lambda/latest/dg/welcome.html | serverless, triggers, concurrency |
| `aws-dynamodb-dg` | Amazon DynamoDB Developer Guide | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html | keys, capacity modes, GSI/LSI, DAX, streams |
| `aws-kms-dg` | AWS KMS Developer Guide | https://docs.aws.amazon.com/kms/latest/developerguide/overview.html | keys, envelope encryption, key policies |
| `aws-cloudwatch-ug` | Amazon CloudWatch User Guide | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html | metrics, alarms, logs |
| `aws-sqs-dg` | Amazon SQS Developer Guide | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html | queues, standard vs FIFO, visibility timeout, DLQ, decoupling |

Other services in the SAA-C03 in-scope list follow the same URL pattern; add them to the JSON only after opening the page.

### Architecture guidance, CLI, news

| id | Title | URL | Free | Updated | Notes |
|---|---|---|---|---|---|
| `aws-waf` | AWS Well-Architected Framework | https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html (resolves to `.../framework/framework.html`) | full | 2026-12-30 | Domains of SAA-C03 map onto the pillars. CC BY-SA 4.0. |
| `aws-waf-opex` | Operational excellence pillar | https://docs.aws.amazon.com/wellarchitected/latest/framework/operational-excellence.html | full | 2026-12-30 | The old `operational-excellence-pillar/welcome.html` URL now redirects here. |
| `aws-waf-security` | Security pillar | https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html | full | 2026-12-30 | Old pillar-whitepaper URL redirects here. |
| `aws-waf-reliability` | Reliability pillar | https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html | full | 2026-12-30 | Same. |
| `aws-waf-performance` | Performance efficiency pillar | https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html | full | 2026-12-30 | Same. |
| `aws-waf-cost` | Cost optimization pillar | https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html | full | 2026-12-30 | Same. |
| `aws-waf-sustainability` | Sustainability pillar | https://docs.aws.amazon.com/wellarchitected/latest/sustainability-pillar/sustainability-pillar.html | full | 2026-12-30 | Still a separate document. |
| `aws-whitepapers` | AWS Whitepapers & Guides (index) | https://aws.amazon.com/whitepapers/ | full | `Last-Modified` 2026-12-17 | Index page; individual papers on docs.aws.amazon.com are CC BY-SA 4.0, the index itself is under Site Terms. |
| `aws-overview-whitepaper` | Overview of Amazon Web Services | https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html | full | 2026-12-30 | Good one-paragraph-per-service map. |
| `aws-cli-ref` | AWS CLI Command Reference (v2) | https://docs.aws.amazon.com/cli/latest/ | full | AWS CLI 2.44.11 | `awscli.amazonaws.com/v2/documentation/api/latest/index.html` redirects here. |
| `aws-whats-new-rss` | AWS "What's New" — Recent Announcements (RSS) | https://aws.amazon.com/about-aws/whats-new/recent/feed/ | full | newest item 2026-12-31 | **Feed verified**: `application/rss+xml`, 100 items. Use to spot service renames/launches that make pages stale. |
| `aws-whats-new-page` | What's New at AWS | https://aws.amazon.com/new/ | full | 2026-12-17 | Human-readable version. |
| `aws-site-terms` | AWS Site Terms | https://aws.amazon.com/terms/ | full | — | States docs.aws.amazon.com documentation is **CC-BY-SA-4.0** and code is **MIT-0**; the rest of aws.amazon.com is personal-use only. |

---

## 2. Networking

| id | Title | Author / publisher | URL | Free | Updated | Licence | Notes / topics |
|---|---|---|---|---|---|---|---|
| `kurose-ross` | Computer Networking: A Top-Down Approach — companion site | J. F. Kurose, K. W. Ross (Pearson) | https://gaia.cs.umass.edu/kurose_ross/index.php | partial | 9th edition (2025) | © authors; no reuse licence stated | The book is paid. Free for everyone: online lectures, PowerPoint slides, Wireshark labs, knowledge checks, interactive problems and animations. Standard university text for the layered model, TCP/UDP, routing, link layer. |
| `hpbn` | High Performance Browser Networking | Ilya Grigorik (O'Reilly) | https://hpbn.co/ | full | © 2013 | **CC BY-NC-ND 4.0** | Excellent on latency, TCP/TLS performance, HTTP/1.1 and HTTP/2, WebSocket, WebRTC. **No HTTP/3/QUIC** — use RFC 9000/9114 for those. ND = no adapted figures. |
| `cn-systems-approach` | Computer Networks: A Systems Approach (6th ed.) | L. Peterson, B. Davie | https://book.systemsapproach.org/ | full | v6.2-dev, site `Last-Modified` 2026-10-20 | **CC BY 4.0** (stated in the GitHub repo) | Free, open, maintained. Covers the full stack plus congestion control and SDN. The most reusable networking text here. |
| `cn-systems-approach-src` | SystemsApproach/book (source repo) | Systems Approach | https://github.com/SystemsApproach/book | full | active repo | CC BY 4.0 | Source of the licence statement; figures are in the repo. |
| `mdn-http` | HTTP — MDN Web Docs | Mozilla contributors | https://developer.mozilla.org/en-US/docs/Web/HTTP | full | `Last-Modified` 2026-12-18 | Prose **CC BY-SA 2.5+**, code samples CC0 (see `mdn-licence`) | Methods, status codes, headers, caching, CORS, cookies, CSP. A Korean locale exists (`/ko/docs/Web/HTTP` returns 200) but may lag English — cite English. |
| `mdn-licence` | Attributions and copyright licensing — MDN | Mozilla | https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license | full | — | — | Attribution format for MDN prose. |

### RFCs (rfc-editor.org, status checked via each RFC's `.json` metadata)

Licence for all IETF-stream RFCs: IETF Trust Legal Provisions (`ietf-tlp`). Whole-document copying and translation are allowed; excerpts are allowed with credit to the IETF and the RFC; **modified text / derivative works are not licensed**; code components are Revised BSD. So: quote short definitions with a citation, otherwise paraphrase.

| id | RFC | Title | Published | Status | Current? |
|---|---|---|---|---|---|
| `rfc9293` | RFC 9293 | Transmission Control Protocol (TCP) | Aug 2022 | Internet Standard | ✅ current (replaced RFC 793) |
| `rfc9846` | RFC 9846 | The Transport Layer Security (TLS) Protocol Version 1.3 | **Jul 2026** | Proposed Standard | ✅ **current TLS 1.3 spec** |
| `rfc8446` | RFC 8446 | TLS 1.3 (original) | Aug 2018 | — | ⚠️ **obsoleted by RFC 9846**. Cite 9846; mention 8446 only as history. |
| `rfc9110` | RFC 9110 | HTTP Semantics | Jun 2022 | Internet Standard | ✅ |
| `rfc9111` | RFC 9111 | HTTP Caching | Jun 2022 | Internet Standard | ✅ |
| `rfc9112` | RFC 9112 | HTTP/1.1 | Jun 2022 | Internet Standard | ✅ |
| `rfc9113` | RFC 9113 | HTTP/2 | Jun 2022 | Proposed Standard | ✅ |
| `rfc9114` | RFC 9114 | HTTP/3 | Jun 2022 | Proposed Standard | ✅ |
| `rfc9000` | RFC 9000 | QUIC: A UDP-Based Multiplexed and Secure Transport | May 2021 | Proposed Standard | ✅ |
| `rfc1034` | RFC 1034 | Domain names — concepts and facilities | Nov 1987 | Internet Standard | ✅ not obsoleted, but updated by many RFCs (2181, 4033–4035, 8020, 8767, 9471…) |
| `rfc1035` | RFC 1035 | Domain names — implementation and specification | Nov 1987 | Internet Standard | ✅ same caveat (updated by 2181, 7766, 8490, 9619…) |
| `rfc4632` | RFC 4632 | Classless Inter-domain Routing (CIDR) | Aug 2006 | BCP | ✅ |
| `rfc1918` | RFC 1918 | Address Allocation for Private Internets | Feb 1996 | BCP | ✅ (updated by RFC 6761) |
| `rfc791` | RFC 791 | Internet Protocol (IPv4) | Sep 1981 | Internet Standard | ✅ (updated by 1349, 2474, 6864) |
| `rfc8200` | RFC 8200 | IPv6 Specification | Jul 2017 | Internet Standard | ✅ (updated by RFC 9673) |
| `ietf-tlp` | — | IETF Trust Legal Provisions (TLP 5) | effective 2015-03-25 | — | licence reference: https://trustee.ietf.org/documents/trust-legal-provisions/tlp-5 |

URL pattern: `https://www.rfc-editor.org/rfc/rfcNNNN.html` (all opened, HTTP 200).

---

## 3. Operating systems

| id | Title | Author / publisher | URL | Free | Updated | Licence | Notes |
|---|---|---|---|---|---|---|---|
| `ostep` | Operating Systems: Three Easy Pieces | R. & A. Arpaci-Dusseau (Arpaci-Dusseau Books) | https://pages.cs.wisc.edu/~remzi/OSTEP/ | full (free PDF chapters) | v1.10, Nov 2023 | © authors; **no open licence**; authors ask to link, not re-host | Processes, scheduling, virtual memory/paging/TLB, concurrency (locks, condition variables, semaphores, deadlock), file systems, crash consistency. Best single text for 정처기/interview OS. |
| `mit-6.1810` | MIT 6.1810 Operating System Engineering (Fall 2026) | MIT PDOS | https://pdos.csail.mit.edu/6.1810/ (redirects to `/6.1810/2026/`) | full | Fall 2026; schedule marked "under construction" | MIT course site, no licence stated | Labs (syscalls, page tables, traps, COW, locks, FS, mmap) on xv6. Use the 2025 site (`https://pdos.csail.mit.edu/6.1810/2025/`, opened) for a complete schedule. Deep / optional for this repo. |
| `xv6-book` | xv6: a simple, Unix-like teaching operating system | R. Cox, F. Kaashoek, R. Morris (MIT) | https://pdos.csail.mit.edu/6.828/2024/xv6/book-riscv-rev4.pdf | full | rev4 (`Last-Modified` 2025-09-05) | not stated on the page | RISC-V edition. HTML version linked from the course: https://mit-pdos.github.io/xv6-riscv-book/ (opened). Source: https://github.com/mit-pdos/xv6-riscv-book (opened). |

---

## 4. Databases

| id | Title | Author / publisher | URL | Free | Updated | Licence | Notes |
|---|---|---|---|---|---|---|---|
| `ddia` | Designing Data-Intensive Applications | M. Kleppmann (1st ed.); M. Kleppmann & C. Riccomini (2nd ed.), O'Reilly | https://dataintensive.net/ | **no** | 2nd edition, March 2026 (author's post: https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html) | © all rights reserved | Not free. Cite by chapter/section; never copy text or figures. Best for replication, partitioning, transactions/isolation, consistency. The O'Reilly library page returned 403 to automated clients. |
| `postgresql-docs` | PostgreSQL Documentation (current) | PostgreSQL Global Development Group | https://www.postgresql.org/docs/current/ | full | PostgreSQL **19.0** (release announced 2026-11-19) | **PostgreSQL licence** (permissive; keep the copyright notice) — `postgresql-legal` | Isolation levels, MVCC, indexes (B-tree, GIN, GiST), EXPLAIN, locking. Pin version-specific links (`/docs/19/...`) when a behaviour changed between versions. |
| `postgresql-legal` | PostgreSQL legal notice | PGDG | https://www.postgresql.org/docs/current/legalnotice.html | full | — | — | "Permission to use, copy, modify, and distribute … documentation for any purpose" with notice. |
| `mysql-refman-8.4` | MySQL 8.4 Reference Manual | Oracle | https://dev.mysql.com/doc/refman/8.4/en/ | full | documents 8.4 through 8.4.13; generated 2026-12-21 | Oracle legal notice (proprietary; see the manual's "Preface and Legal Notices") | 8.4 is the long-term line; the version selector marks **9.7** as current. curl got 403 (bot block); WebFetch opened it. InnoDB, isolation, locking, indexes. |
| `mysql-refman-9.7` | MySQL 9.7 Reference Manual | Oracle | https://dev.mysql.com/doc/refman/9.7/en/ | full | documents 9.7.4; generated 2026-12-14 | same | LTS vs Innovation status not shown on the opened part — check section 1.3 before stating it. |
| `use-the-index-luke` | Use The Index, Luke! | Markus Winand | https://use-the-index-luke.com/ | full (web edition of *SQL Performance Explained*) | © 2010–2026 | **All rights reserved** | B-tree index mechanics, composite index order, LIKE/functions, joins, sorting, pagination — across Oracle, MySQL, PostgreSQL, SQL Server, Db2. Excellent for SQLD/interview index questions. |

---

## 5. Data structures & algorithms

| id | Title | Author / publisher | URL | Free | Updated | Licence | Notes |
|---|---|---|---|---|---|---|---|
| `ods` | Open Data Structures | Pat Morin (AU Press) | https://opendatastructures.org/ | full | site `Last-Modified` 2020-09-18 (stable) | **CC BY 2.5 Canada** (text and code; commercial use and adaptation allowed) | Lists, hash tables, trees, heaps, sorting, graphs; pseudocode, Java and C++ (beta) editions. Figures may be adapted with attribution. |
| `erickson-algorithms` | Algorithms | Jeff Erickson | https://jeffe.cs.illinois.edu/teaching/algorithms/ | full | 1st ed., June 2019 (page `Last-Modified` 2025-10-05) | **Book: CC BY 4.0.** The separate extra lecture notes on the same site are **CC BY-NC-SA 4.0** | Recursion, backtracking, DP, greedy, graphs, shortest paths, NP-hardness. Rigorous; good for "why", less for exam drills. |
| `visualgo` | VisuAlgo | Steven Halim et al., NUS | https://visualgo.net/en | full | live site | Custom terms: free to use; screenshots/videos allowed **with citation**; no re-hosting, no forks | Animated sorting, BST/AVL, heaps, hash tables, graph traversal, SSSP, MST. Link to it from pages; do not embed its code. No Korean UI. |

---

## 6. Korean exam sources, blogs and feeds

### Exams

| id | Title | Publisher | URL | Free | Updated | Notes |
|---|---|---|---|---|---|---|
| `qnet-criteria` | 출제기준 자료실 목록 | 한국산업인력공단 Q-Net | https://www.q-net.or.kr/cst006.do?id=cst00601&code=1202&gSite=Q&gId= | full | page opens (HTTP 200); list is JavaScript-rendered | **Authority for the 정보처리기사 syllabus.** Search "정보처리기사" in the list and download the PDF. Secondary pages found in this run say the 2026 criteria ran 2026-01-01 – 2026-12-31 and a **new criteria set applies 2027-01-01 – 2029-12-31** (reported as a 4-subject written exam). This could not be read on Q-Net itself in this run → confirm on Q-Net before writing the 정처기 module plan. |
| `dataq-sqld` | SQL 개발자(SQLD) 시험 안내 | 한국데이터산업진흥원 (KDATA), 데이터자격검정 | https://www.dataq.or.kr/www/sub/a_04.do | full | no date on page | Opened. 공인자격 제2022-04호. 2 subjects: 데이터 모델링의 이해 (10 Q) + SQL 기본 및 활용 (40 Q), 50 Q / 90 min, pass 60+ with no subject under 40%, 4 times a year, certificate valid 2 years. |
| `dataq-home` | 데이터자격검정 | KDATA | https://www.dataq.or.kr/ | full | — | Schedules and notices. |

Q-Net and KDATA pages are © the agencies. Cite them; do not reproduce 기출 (past-exam) questions — see [Avoid](#sources-to-avoid).

### Korean tech blogs (practice-oriented; good for "how it works in production" examples, not for definitions)

| id | Blog | URL | RSS (verified) | Newest item seen | Reliability |
|---|---|---|---|---|---|
| `toss-tech` | 토스 기술 블로그 (Toss Tech) | https://toss.tech/ | `toss-tech-rss` https://toss.tech/rss.xml — `text/xml`, 20 items | 2026-12-28 | Company engineering blog; posts are first-hand, edited. Mix of frontend, payments infra, data, AI. |
| `woowahan-tech` | 우아한형제들 기술블로그 | https://techblog.woowahan.com/ | `woowahan-tech-rss` https://techblog.woowahan.com/feed/ — `application/rss+xml`, 10 items | 2026-12-22 | Strong backend/Java/Spring, DB, infra content. |
| `kakao-tech` | 카카오테크 (tech.kakao.com) | https://tech.kakao.com/ | `kakao-tech-rss` https://tech.kakao.com/feed/ (→ `/feed`, 10 items); `https://tech.kakao.com/blog/feed` also works (12 items) | 2026-12-16 | Large-scale systems, infra, AI. |

No open licence was found or checked for these blogs → treat as **all rights reserved**: link and summarise, never copy text or images. Posts describe one company's setup at one point in time; cross-check general claims against docs/RFCs.

### Aggregator feeds (for discovery only — never cite an aggregator; cite the original article)

| id | Feed | URL | Verified |
|---|---|---|---|
| `geeknews-rss` | GeekNews (긱뉴스) | https://news.hada.io/rss/news | Redirects to `https://feeds.feedburner.com/geeknews-feed`; Atom, 20 entries, newest 2026-12-31. The HTML site returned 403 to curl. Subscribe to the feedburner URL if the redirect ever breaks. |
| `hnrss-frontpage` | Hacker News front page (hnrss.org) | https://hnrss.org/frontpage | RSS, 20 items, newest 2026-12-30. Docs for other filters: https://hnrss.org/ (→ hnrss.github.io). |
| `hn-rss` | Hacker News official RSS | https://news.ycombinator.com/rss | RSS, opened. |

---

## 7. Diagram and quote licence check

The app draws **all of its own diagrams**. This table says what may be adapted *if ever needed*, and what may only be linked.

| Source | Figures reusable? | Conditions |
|---|---|---|
| Computer Networks: A Systems Approach (`cn-systems-approach`) | ✅ Yes | CC BY 4.0 — credit authors, link licence, note changes. |
| Algorithms, Erickson (`erickson-algorithms`) | ✅ Yes (book) | CC BY 4.0. The author's *other* lecture notes are CC BY-NC-SA — fine for a non-commercial repo but ShareAlike would bind that page; avoid. |
| Open Data Structures (`ods`) | ✅ Yes | CC BY 2.5 CA. |
| AWS docs on docs.aws.amazon.com (`aws-*`) | ⚠️ Text yes, figures unclear | Site Terms license documentation as CC BY-SA 4.0 (ShareAlike would apply to the adapted page). Terms do not say diagrams are included, and AWS logos/marks are excluded. → **Draw our own**; do not reuse AWS diagrams. AWS architecture icons were not checked in this run — check their own terms before using them. |
| MDN (`mdn-http`) | ⚠️ Prose CC BY-SA 2.5+ | ShareAlike. Short quotes with attribution are fine; don't adapt figures. |
| RFCs (`rfc*`) | ⚠️ Partly | Excerpts with credit OK; **modified** text/figures (derivative works) not licensed. ASCII diagrams: quote verbatim with citation or redraw from scratch. |
| PostgreSQL docs (`postgresql-docs`) | ✅ Permissive | Keep the PGDG copyright notice. Still prefer our own diagrams. |
| HPBN (`hpbn`) | ❌ No adaptations | CC BY-NC-ND 4.0 — no derivatives. Link only. |
| VisuAlgo (`visualgo`) | ⚠️ Screenshots with citation | No re-hosting or forks. Prefer linking. |
| OSTEP, Kurose & Ross, xv6 book, MIT course, DDIA, Use The Index Luke, MySQL docs, Q-Net/KDATA, company blogs | ❌ No | All rights reserved or no licence stated. Link and paraphrase only. |

---

## How to cite (repo rule)

1. Every concept page has a `sources:` list in frontmatter (schema already in `05-architecture.md`: `title`, `url`, `accessed`, min 1). Add an optional `ref` with the catalog `id` from `03-sources.json` and an optional `section`:

   ```yaml
   sources:
     - ref: rfc9293
       title: "RFC 9293: Transmission Control Protocol (TCP)"
       url: https://www.rfc-editor.org/rfc/rfc9293.html#section-3.5
       section: "3.5 Establishing a Connection"
       accessed: 2026-12-31
   ```

2. Link to the **deepest stable URL** (section anchor, chapter page), not the home page. For versioned docs (PostgreSQL, MySQL, AWS CLI) use the version in the URL when the behaviour is version-specific.
3. **Primary source first**: an AWS page or RFC beats a textbook; a textbook beats a blog. Each SAA page cites at least one docs.aws.amazon.com page; each 정처기 page cites the Q-Net 출제기준 item it covers; each SQLD page cites `dataq-sqld` plus a DB doc.
4. **Write fresh.** Paraphrase in our own words and examples. At most one short direct quote per page (under ~15 words), in quotation marks, with its source. Never copy book text, figures, exam questions or blog code.
5. `accessed` = the date someone last opened the page and checked the claim. When a page is re-checked, bump `accessed` (and `updated`). Pages whose sources are over 12 months old get flagged for review.
6. When a source changes status (e.g. an RFC is obsoleted, as RFC 8446 → RFC 9846, or an exam guide gets a new version), update the JSON entry and grep for its `id`.

---

## Sources to avoid

- **Exam dumps and "real exam question" sites** for SAA-C03, 정처기 or SQLD. They break AWS's certification agreement and are often wrong. Do not link them.
- **기출문제 wording.** Past 정처기/SQLD questions (including those republished on blogs, cafés and wikis) are copyrighted by the exam bodies. Learn the *topic* from them; write original questions. Never paste or lightly reword a past question or its options.
- **Copied third-party practice questions** (Udemy, Skill Builder sets, books). Use them for self-study only; nothing goes into the repo.
- **Obsolete specs as primary citations**: RFC 793 (→ 9293), RFC 2616 / 7230–7235 (→ 9110–9112), RFC 7540 (→ 9113), RFC 8446 (→ 9846), old Well-Architected pillar-whitepaper URLs (now redirect into the framework).
- **Outdated AWS material**: blog posts, videos or courses written for SAA-C02 or older, and anything quoting service limits without a date. Check against the current docs and the SAA-C03 in-scope list.
- **Paywalled pages as the only source** (DDIA, O'Reilly library pages, Medium member-only posts). If cited, pair with a free primary source.
- **Content farms and SEO summaries**: AI-generated "top 50 interview questions" pages, scraped copies of MDN/AWS docs, tistory/velog posts that just restate a textbook without sources. A personal blog is acceptable only for a first-hand experience and never as the source of a definition.
- **Secondary wikis for exam facts** (e.g. pages found in this run that restate Q-Net criteria). Use them to find what to check; cite Q-Net/KDATA themselves.
- **Aggregators** (GeekNews, Hacker News): discovery only; cite the linked original.

---

## Not verified in this run

| Candidate | URL tried | Result | What to do |
|---|---|---|---|
| CMU 15-445/645 Intro to Database Systems (lecture notes, slides) | https://15445.courses.cs.cmu.edu/fall2025/ and `/fall2024/schedule.html` | TCP connection timed out (curl and WebFetch) from this network | Open it from another network; record term, free status and licence before adding. The CMU Database Group YouTube channel (https://www.youtube.com/@CMUDatabaseGroup) did open (HTTP 200) but its contents were not reviewed. |
| Cloudflare Learning Center | https://www.cloudflare.com/learning/ and `/learning/dns/what-is-dns/` | HTTP 403 bot challenge to automated clients (not bypassed) | Open in a browser; it is a vendor explainer, so use it for intuition only and pair every claim with an RFC. |
