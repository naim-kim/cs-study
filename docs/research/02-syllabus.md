# 02 · Exam syllabus research (SAA-C03 · 정보처리기사 필기 · SQLD · interview CS)

Researched 2026-12-31. Every claim below comes from a page opened in this run (listed in [Sources](#sources)). Where the official document could not be opened, the gap is stated and the secondary source is labelled **secondary**.

## Summary

- **AWS SAA-C03** (top priority, exam by 2027-04-07). The official exam guide is now an HTML guide on docs.aws.amazon.com. Its change history shows **v1.0 (2026-08-28)** and **v1.1 (2026-10-29)**. Format: **65 questions (50 scored + 15 unscored), 130 minutes, scaled score 100–1,000, pass at 720**, compensatory scoring. Domains: **Secure 30% · Resilient 26% · High-Performing 24% · Cost-Optimized 20%**, with 14 task statements. Recent changes: Amazon Elastic Transcoder was removed from the in-scope list. The in-scope list uses the name **"Amazon Quick"** in the analytics category and **"Amazon SageMaker AI"**. Exam questions now use short service names (for example "Amazon SNS"), and the full names are in the exam's Help feature. I found no SAA-C04 announcement.
- **정보처리기사 필기**: **the format changes on 2027-01-01**. Q-Net's 종목 page that I opened still shows the 2026 format: 5 subjects, 20 questions per subject, 30 minutes per subject. Pass mark: **40+ in every subject and an average of 60+**. The new **출제기준 for 2027-01-01 to 2029-12-31** has **4 subjects, 80 questions, 2 hours**. 소프트웨어설계 is merged into a new first subject, 소프트웨어 개발. Any exam Naim takes from now on uses the new standard. I could not open the 출제기준 file itself (a Q-Net download). The item list below is copied from IT위키 (**secondary**). Q-Net posted a notice on 2026-10-08 about the 2027 changes. I opened the notice page but not its PDF attachment.
- **SQLD**: the official KDATA page (dataq.or.kr) gives **50 questions in 90 minutes**. Subject 1, 데이터 모델링의 이해, has 10 questions (20 points). Subject 2, SQL 기본 및 활용, has 40 questions (80 points). Pass needs **60+ total, with no subject under 40%**. The 2024 scope change comes from **secondary** sources only:
  - Added: PIVOT/UNPIVOT, regular expressions, Top-N queries, hierarchical queries, and a "관리 구문" group (DML/TCL/DDL/DCL).
  - Removed: procedural SQL and optimizer/index topics.
  - Renamed: subject 1's second main item changed from "데이터 모델과 성능" to "데이터 모델과 SQL".
  - I could **not** confirm from a fetched source whether the question count changed in 2024.
- **Interview CS** has no official syllabus. The list here is **derived** from two popular Korean GitHub repos and two textbook tables of contents: JaeYeopHan/Interview_Question_for_Beginner (21.9k★), gyoogle/tech-interview-for-developer (17.7k★), OSTEP, and Kurose & Ross 8e.
- **Unified concept list: 264 IDs**. 146 of them are used by 2+ goals. Counts by goal: SAA 155, jcg 118, interview 133, coding 61, sqld 27. SAA concepts carry `saaOrder` in the order of Stephane Maarek's course sections. That section list comes from a **third-party mirror** of the course page (2025 edition, 33 sections), because Udemy returned 403. It matches the order Naim gave.

Goal codes: `saa` = AWS SAA-C03, `jcg` = 정보처리기사 필기, `sqld` = SQLD, `interview` = interview CS, `coding` = coding concepts.

---

## 1. AWS Certified Solutions Architect – Associate (SAA-C03)

**Official source:** AWS exam guide (HTML). Change history: v1.0 published 2026-08-28, v1.1 published 2026-10-29. AWS says guide updates are published about one month before they appear on the exam.

### Format

| Item | Value | Source |
|---|---|---|
| Questions | 65 total: 50 scored + 15 unscored (unscored questions are not identified) | exam guide |
| Types | Multiple choice (1 of 4); multiple response (2+ of 5+) | exam guide |
| Duration | 130 minutes | aws.amazon.com certification page |
| Score | Scaled 100–1,000, **pass at 720**, compensatory (no per-section pass mark), no penalty for guessing | exam guide |
| Cost / delivery | 150 USD; Pearson VUE test center or online proctored; Korean is available | certification page |
| Target candidate | At least 1 year of hands-on experience designing cloud solutions on AWS | exam guide |

### Domains and task statements

| Domain | Weight | Task statements |
|---|---|---|
| 1. Design Secure Architectures | 30% | 1.1 Design secure access to AWS resources · 1.2 Design secure workloads and applications · 1.3 Determine appropriate data security controls |
| 2. Design Resilient Architectures | 26% | 2.1 Design scalable and loosely coupled architectures · 2.2 Design highly available and/or fault-tolerant architectures |
| 3. Design High-Performing Architectures | 24% | 3.1 High-performing/scalable storage · 3.2 High-performing elastic compute · 3.3 High-performing database solutions · 3.4 High-performing/scalable network architectures · 3.5 High-performing data ingestion and transformation |
| 4. Design Cost-Optimized Architectures | 20% | 4.1 Cost-optimized storage · 4.2 Cost-optimized compute · 4.3 Cost-optimized database · 4.4 Cost-optimized network architectures |

Key knowledge and skill items per task, condensed from the guide:

- **1.1** Multi-account access control; federation (IAM, IAM Identity Center); global infrastructure; least privilege; shared responsibility model. *Skills:* MFA for IAM users and the root user; an authorization model built from users, groups, roles and policies; RBAC (STS, role switching, cross-account access); multi-account strategy (Control Tower, SCPs); resource policies; federating a directory service with IAM roles.
- **1.2** Securing application configuration and credentials; service endpoints; ports, protocols and traffic; secure application access; Cognito, GuardDuty, Macie; external threats (DDoS, SQL injection). *Skills:* VPC security (security groups, route tables, NACLs, NAT gateways); public vs private subnets; Shield, WAF, IAM Identity Center, Secrets Manager; VPN and Direct Connect.
- **1.3** Data access and governance, recovery, retention and classification; encryption and key management. *Skills:* compliance; encryption at rest (KMS) and in transit (ACM/TLS); key access policies; backups and replication; lifecycle and protection policies; key rotation and certificate renewal.
- **2.1** API Gateway and REST; managed services (Transfer Family, SQS, Secrets Manager); caching; stateless vs stateful microservices; event-driven design; horizontal vs vertical scaling; CDN; moving applications into containers; ALB; multi-tier; pub/sub; Fargate and Lambda; object/file/block storage; ECS/EKS; read replicas; Step Functions.
- **2.2** Regions, AZs and Route 53; Comprehend and Polly; route tables; DR (backup/restore, pilot light, warm standby, active-active, RPO/RTO); distributed design patterns; failover; immutable infrastructure; ALB; RDS Proxy; service quotas and throttling; durability and replication; X-Ray. *Skills:* automation for infrastructure integrity; multi-AZ and multi-Region HA; removing single points of failure; choosing a DR strategy; making legacy applications reliable without code changes.
- **3.1** Hybrid storage; S3, EFS, EBS; object/file/block.
- **3.2** Batch, EMR, Fargate; edge and distributed computing; pub/sub; EC2 Auto Scaling and AWS Auto Scaling; Lambda and Fargate; ECS/EKS. *Skills:* decoupling; scaling metrics; choosing **EC2 instance types**; resource sizing (for example Lambda memory).
- **3.3** ElastiCache; read- vs write-heavy access patterns; capacity units, instance types, Provisioned IOPS; connections and proxies; homogeneous and heterogeneous migrations; read replicas; serverless, relational, non-relational and in-memory databases. *Skills:* MySQL vs PostgreSQL; Aurora vs DynamoDB; adding caching.
- **3.4** CloudFront and Global Accelerator; subnet tiers, routing and IP addressing; ALB; VPN, Direct Connect, PrivateLink. *Skills:* global, hybrid and multi-tier topologies; resource placement; load-balancing strategy.
- **3.5** Athena, Lake Formation, Amazon Quick; ingestion patterns; DataSync and Storage Gateway; Glue; Kinesis. *Skills:* data lakes; streaming; data transfer; visualization; EMR; format conversion (.csv to .parquet).
- **4.1** Requester Pays; cost allocation tags and multi-account billing; Cost Explorer, Budgets, CUR; FSx, EFS, S3, EBS; backup; HDD vs SSD volumes; lifecycles; DataSync, Transfer Family, Storage Gateway; storage tiering.
- **4.2** Cost tools; **purchasing options (Spot, Reserved Instances, Savings Plans)**; edge processing; Outposts; **instance types, families and sizes (memory optimized, compute optimized, virtualization)**; containers, serverless and microservices; auto scaling and hibernation. *Skills:* ALB (L7) vs NLB (L4) vs GWLB; horizontal vs vertical scaling and hibernation; Lambda vs EC2 vs Fargate; prod vs non-prod availability; choosing instance family and size.
- **4.3** Caching; retention; capacity units; proxies; engines; replicas; Aurora and DynamoDB. *Skills:* snapshot frequency; DynamoDB vs RDS vs serverless; time-series and columnar formats; schema and data migration.
- **4.4** NAT instance vs NAT gateway cost; private lines and VPNs; Transit Gateway and VPC peering; DNS. *Skills:* one shared NAT gateway vs one per AZ; Direct Connect vs VPN vs internet; routing to cut transfer cost (VPC endpoints, Global Accelerator, AZ-to-AZ, Region-to-Region); CDN; throttling; bandwidth.

### In-scope services (official list, "non-exhaustive and subject to change")

- **Analytics:** Athena, Data Exchange, Data Pipeline, EMR, Glue, Kinesis, Lake Formation, MSK, OpenSearch Service, Amazon Quick, Redshift
- **Application Integration:** AppFlow, EventBridge, MQ, SNS, SQS, Step Functions
- **Cost Management:** Budgets, Cost and Usage Report, Cost Explorer, Savings Plans
- **Compute:** Batch, EC2, EC2 Auto Scaling, Elastic Beanstalk, Outposts, Serverless Application Repository, VMware Cloud on AWS, Wavelength
- **Containers:** ECR, ECS, ECS Anywhere, EKS, EKS Anywhere, EKS Distro
- **Database:** Aurora, Aurora Serverless, DocumentDB, DynamoDB, ElastiCache, Keyspaces, Neptune, RDS, Redshift
- **Developer Tools:** X-Ray
- **Front-End Web and Mobile:** Amplify, API Gateway, Device Farm
- **Machine Learning:** Comprehend, Lex, Polly, Rekognition, SageMaker AI, Textract, Transcribe, Translate
- **Management and Governance:** Auto Scaling, **CLI**, CloudFormation, CloudTrail, CloudWatch, Compute Optimizer, Config, Control Tower, Health Dashboard, License Manager, Managed Grafana, Managed Service for Prometheus, Management Console, Organizations, Proton, Service Catalog, **Systems Manager**, Well-Architected Tool
- **Media:** Kinesis Video Streams
- **Migration and Transfer:** Application Discovery Service, Application Migration Service, DataSync, DMS, Snow Family, Transfer Family
- **Networking and Content Delivery:** Client VPN, CloudFront, Direct Connect, ELB, Global Accelerator, PrivateLink, Route 53, Site-to-Site VPN, Transit Gateway, VPC
- **Security, Identity, and Compliance:** Artifact, ACM, CloudHSM, Cognito, Detective, Directory Service, Firewall Manager, GuardDuty, IAM Identity Center, Inspector, KMS, Macie, Network Firewall, RAM, Secrets Manager, Security Hub, Shield, WAF, **IAM**
- **Serverless:** Fargate, Lambda
- **Storage:** Backup, EBS, EFS, FSx (all types), S3, S3 Glacier, Storage Gateway

### Out-of-scope services (official list)

MWAA; Lightsail; RDS on VMware; CDK, CloudShell, CodeArtifact, CodeBuild, CodeCommit, CodeDeploy, Corretto, Fault Injection Service, Tools and SDKs; Location Service; GameLift; **all IoT services**; MXNet, DLAMI, Deep Learning Containers, HealthLake, Inferentia, Personalize, PyTorch/TensorFlow on AWS; Console Mobile App, Distro for OpenTelemetry; all Elemental media services and IVS; Migration Evaluator; Cloud Map; Braket; Ground Station.

### Recent changes (from the guide's Revisions page and the certification page)

- Removed from the in-scope list: **Amazon Elastic Transcoder**.
- Removed from the out-of-scope list (these services are no longer listed anywhere): DeepComposer, DevOps Guru, Elastic Inference, Managed Blockchain, Sumerian.
- The exam uses official short service names (for example "Amazon SNS"). The Help feature in the exam maps short names to full names. This applies to the English version now and will reach other languages over time.
- The guide lists "Amazon Quick" in Analytics and Task 3.5, and "Amazon SageMaker AI" in Machine Learning. Learn the services under those names.
- The Italian-language exam retires after 2026-12-31. This does not affect Naim.
- A search for an SAA-C04 announcement found nothing official, only a 2022 blog guess.

### First SAA week: IAM & AWS CLI, then EC2 Fundamentals

These are the concepts the guide expects for Maarek sections 3–5, each tied to the task statement it supports. "Inference" means the guide does not name the item, and the link is my judgement. The task-statement column is sourced from the guide. The "What to know" column is a study prompt for writing concept pages and was **not** checked against AWS docs in this run, so verify details such as port numbers and RI terms when you write each page.

| Concept ID | What to know | Task statement (guide wording) |
|---|---|---|
| `aws-global-infrastructure` | Regions, AZs, edge locations; how to choose a Region | 1.1 knowledge "AWS global infrastructure (for example, Availability Zones, AWS Regions)"; also 2.2, 3.3, 4.2 |
| `shared-responsibility-model` | What AWS secures vs what you secure | 1.1 knowledge "The AWS shared responsibility model" |
| `iam-users-groups` | Users, groups, no nested groups | 1.1 skill "Designing a flexible authorization model that includes IAM users, groups, roles, and policies" |
| `iam-policy` | JSON structure: Version, Statement, Effect, Action, Resource, Principal, Condition | 1.1 skill (same as above) |
| `least-privilege` | Grant only what is needed | 1.1 knowledge "AWS security best practices (for example, the principle of least privilege)" |
| `iam-mfa-root` | Lock down the root user; password policy; MFA device types | 1.1 skill "Applying AWS security best practices to IAM users and root users (for example, multi-factor authentication [MFA])" |
| `iam-access-keys` | Access key ID and secret; never share; rotate | 1.2 knowledge "Application configuration and credentials security" |
| `aws-cli` | Console vs CLI vs SDK; configure profiles | Listed in-scope (Management and Governance: "AWS CLI"); no task statement names it. Note that **CloudShell and the SDKs are out of scope** |
| `iam-roles` | Roles for AWS services; EC2 instance profile instead of keys on the instance | 1.1 skill "…users, groups, roles, and policies"; 1.2 knowledge "Application configuration and credentials security" (inference) |
| `iam-security-tools` | Credentials Report (account level), Access Advisor (user level) | 1.1 "AWS security best practices"; 1.3 knowledge "Data access and governance" (inference) |
| `authn-vs-authz`, `rbac` | Who you are vs what you may do; role-based access | 1.1 skill "Designing a role-based access control strategy (for example, AWS STS, role switching, cross-account access)". The STS and cross-account parts come later, in Maarek's IAM-advanced section 25 |
| `iam-policy-evaluation` *(preview only)* | Explicit deny beats allow; default deny | 1.1 "flexible authorization model" and "Determining the appropriate use of resource policies". Taught fully in section 25, so learn the basic deny rule now |
| `ec2-basics` | Instance = AMI + type + storage + network + security groups + user data | 3.2 skill "Selecting the appropriate compute options and features (for example, EC2 instance types)" |
| `ec2-instance-types` | General purpose, compute optimized, memory optimized, storage optimized, accelerated; naming such as `m5.2xlarge` | 3.2 skill (EC2 instance types); 4.2 knowledge "Instance types, families, and sizes (for example, memory optimized, compute optimized, virtualization)"; 4.2 skills "Selecting the appropriate instance family / size" |
| `virtualization` | Hypervisor and VM basics behind EC2 | 4.2 knowledge "…virtualization" |
| `security-groups` | Stateful, allow rules only, can reference other security groups, attached to the ENI | 1.2 skill "Designing VPC architectures with security components (for example, security groups…)"; 1.2 knowledge "Control ports, protocols, and network traffic on AWS" |
| `well-known-ports` | 22 SSH, 21 FTP, 22 SFTP, 80 HTTP, 443 HTTPS, 3389 RDP | 1.2 knowledge "Control ports, protocols, and network traffic on AWS" |
| `ssh-and-instance-connect` | SSH key pairs, EC2 Instance Connect; **Session Manager** (`systems-manager`, ordered later) needs no open port 22 | 1.2 knowledge "Secure application access" (inference); Systems Manager is in scope |
| `ec2-user-data` | Bootstrap script that runs once at first boot, as root | No direct wording. Closest is 2.2 skill "Determining automation strategies to ensure infrastructure integrity" (inference) |
| `ec2-purchasing-options` | On-Demand, Reserved (1/3 years, Convertible), Savings Plans, Spot (and Spot Fleet), Dedicated Hosts and Dedicated Instances, Capacity Reservations | 4.2 knowledge "AWS purchasing options (for example, Spot Instances, Reserved Instances, Savings Plans)"; Savings Plans is also in-scope under Cost Management |

Week 2 follows in the same order (Maarek sections 6–7): `public-vs-private-ip`, `elastic-ip-eni`, `placement-groups`, `ec2-hibernate` (4.2 "Scaling strategies (for example, auto scaling, hibernation)"), then EBS, AMI, instance store and EFS (3.1, 4.1).

---

## 2. 정보처리기사 필기 (Engineer Information Processing, written)

### Status of the official documents

- **Q-Net 종목 page (official, opened):** 필기 subjects "1. 소프트웨어설계 2. 소프트웨어개발 3. 데이터베이스구축 4. 프로그래밍언어활용 5. 정보시스템구축관리". Format "객관식 4지 택일형, 과목당 20문항(과목당 30분)". Pass mark "100점을 만점으로 하여 과목당 40점 이상, 전과목 평균 60점 이상". 실기 is 필답형, 2시간30분, pass at 60. **This is the 2026 format.**
- **Q-Net notice (official, page opened):** "국가기술자격법 시행규칙 개정에 따라 2027년부터 변경되는 자격종목 안내", posted 2026-10-08. The details are in the attachment "27-28 법령개정사항(연도별 적용사항 알림)_최종.pdf", which I did **not** open.
- **출제기준 2027.1.1–2029.12.31 (official HWP/PDF on Q-Net):** **not fetched.** Everything below comes from IT위키's copy (**secondary**, last edited 2026-10-05). IT위키 says the page transcribes the official standard.
- A tilnote article (**secondary**) says the pass mark is unchanged in 2027 and cites 고용노동부령 제483호 (amended 2026-09-07).

### Format, 2027-01-01 to 2029-12-31 (secondary)

**4 subjects × 20 questions = 80 multiple-choice questions, 2 hours.** The pass mark stays at 40+ per subject and 60+ average, so a candidate needs at least 8/20 in each subject and 48/80 overall. Changes from 2026:
- 소프트웨어설계 is merged into 소프트웨어 개발, together with the methodology item from 정보시스템구축관리.
- '현행 시스템 분석' and '데이터 입출력 구현' are dropped.
- 자료구조 moves under 프로그래밍 언어 활용 > 기본문법 활용.
- 실기 is unchanged.

### Subjects, 주요항목 and 세부항목 (2027–2029, secondary)

**과목 1. 소프트웨어 개발 (20문항)**

| 주요항목 | 세부항목 (세세항목 highlights) |
|---|---|
| 요구사항 확인 | 요구사항 확인 (요구분석기법, UML, 애자일) · 분석모델 확인 (객체지향 분석, 데이터 모델링, CASE, 요구사항 추적 매트릭스) |
| 화면 설계 | UI 요구사항 확인 (UI 표준·지침, 스토리보드) · UI 설계 (감성공학, 목업) |
| 애플리케이션 설계 | 공통 모듈 설계 (UML, SW 아키텍처, 재사용, 모듈화, **결합도·응집도**) · 객체지향 설계 (OOP, **디자인패턴**) |
| 인터페이스 설계 | 인터페이스 요구사항 확인 · 대상 식별 · 상세 설계 (데이터 명세, 오류 처리, 미들웨어) |
| 소프트웨어개발 방법론 활용 | 방법론 선정 (생명주기 모델, 개발 방법론, **COCOMO·기능 점수**) · 방법론 테일러링 (ISO/IEC/IEEE 12207, 프레임워크) |
| 통합 구현 | 모듈 구현 (단위 모듈 구현·테스트) · 통합 구현 관리 (IDE, 협업도구, 형상관리) |
| 제품소프트웨어 패키징 | 패키징 (CI/CD, APM, DRM) · 매뉴얼 작성 (ISO/IEC 9126, SQuaRE) · 버전관리 (Git, SVN, Jenkins) |
| 애플리케이션 테스트 관리 | 테스트케이스 설계 (테스트 레벨, 시나리오, 오라클) · 통합 테스트 (결함관리·자동화 도구) · 성능 개선 (알고리즘, 코드 품질 분석, 리팩토링·클린 코드) |
| 인터페이스 구현 | 설계 확인 · 기능 구현 (인터페이스 보안, 연계 테스트) · 구현 검증 |

**과목 2. 데이터베이스 구축 (20문항)**

| 주요항목 | 세부항목 (세세항목 highlights) |
|---|---|
| SQL 응용 | 절차형 SQL (트리거, 이벤트, 사용자 정의 함수) · 응용 SQL (DML, DCL, **윈도우 함수, 그룹 함수**, 오류 처리) |
| SQL 활용 | 기본 SQL (DDL, 관계형 모델, **트랜잭션**, 데이터 사전) · 고급 SQL (**뷰, 인덱스, 집합 연산자, 조인, 서브쿼리**) |
| 논리 데이터베이스 설계 | 관계데이터베이스 모델 (관계 대수·해석, 시스템 카탈로그) · 데이터모델링 및 설계 (**E-R 모델, 정규화**, 품질 검증) |
| 물리 데이터베이스 설계 | 물리요소 조사 분석 (스토리지, **분산 DB, 이중화**, DB 암호화, 접근제어) · 물리속성 설계 (**파티셔닝**, 클러스터링, **백업**) · 물리 모델링 (무결성, 키, 반정규화) · 반정규화 · 품질 검토 (CRUD 분석, SQL 튜닝) |
| 데이터 전환 | 전환 기술 (초기 데이터 구축, **ETL**) · 전환 수행 · 데이터 정제 |

**과목 3. 프로그래밍 언어 활용 (20문항)**

| 주요항목 | 세부항목 (세세항목 highlights) |
|---|---|
| 서버프로그램 구현 | 개발환경 구축 (스프링, 전자정부 프레임워크) · 서버 프로그램 구현 (보안 취약성, API) · 배치 프로그램 |
| 프로그래밍 언어 활용 | 기본문법 (데이터 타입, **자료구조**, 변수, 연산자) · 언어특성 (절차적·객체지향·스크립트·선언형) · 라이브러리 (입출력, 예외 처리) |
| 응용 SW 기초 기술 활용 | 운영체제 기초 (**메모리 관리, 프로세스 스케줄링**, 환경변수, 쉘 스크립트) · 네트워크 기초 (**OSI 계층형 모델, IP, TCP/UDP**) · 기본 개발환경 (웹서버, DB서버) |

**과목 4. 정보시스템 구축관리 (20문항)**

| 주요항목 | 세부항목 (세세항목 highlights) |
|---|---|
| IT프로젝트 정보시스템 구축관리 | 네트워크 구축 관리 (신기술, 라우터·스위치) · SW 구축 관리 (SW 개발보안 정책) · HW 구축 관리 (Secure-OS, NAS/DAS/SAN, **고가용성**) · DB 구축 관리 |
| 소프트웨어 개발 보안 구축 | SW개발 보안 설계 (Secure SDLC, 입력 검증, 인증·접근제어, 세션 통제) · SW개발 보안 구현 (**암호 알고리즘**, 코드 오류, API 오용) |
| 시스템 보안 구축 | 시스템 보안 설계 (**서비스 공격 유형**, 서버 인증·접근통제, 보안 아키텍처) · 시스템 보안 구현 (로그 분석, 보안 솔루션, 취약점 분석) |

---

## 3. SQLD (SQL 개발자), Korea Data Agency (KDATA)

**Official page (dataq.or.kr, opened):** 50 multiple-choice questions, 100 points, **90 minutes**, held 4 times a year, no eligibility requirement. Pass needs **60+ total, and any subject under 40% fails**. The certificate is valid for 2 years and becomes permanent after 보수교육.

| 과목 | 문항 (배점) | 주요항목 | 세부항목 |
|---|---|---|---|
| 1. 데이터 모델링의 이해 | 10 (20점) | 데이터 모델링의 이해 | 데이터 모델의 이해, 엔터티, 속성, 관계, 식별자 |
| | | 데이터 모델과 SQL | 정규화, 관계와 조인의 이해, 모델이 표현하는 트랜잭션의 이해, Null 속성의 모델링, 본질식별자 vs 인조식별자 |
| 2. SQL 기본 및 활용 | 40 (80점) | SQL 기본 | 관계형 DB 개요, SELECT, 함수, WHERE, GROUP BY·HAVING, ORDER BY, 조인, 표준 조인 |
| | | SQL 활용 | 서브쿼리, 집합 연산자, 그룹 함수, 윈도우 함수, Top N 쿼리, 계층형 질의와 셀프 조인, PIVOT·UNPIVOT, 정규 표현식 |
| | | 관리 구문 | DML, TCL, DDL, DCL |

**2024 change (secondary: IT위키 "SQL 개발자 교본", blogs and course listings).** IT위키 compares the current items with the old "SQL 전문가 가이드" scope and says the new scope is "2024년 시험부터 적용된 것으로 알려져 있다":
- Subject 1, second main item: "데이터 모델과 성능" was replaced by "데이터 모델과 SQL". Normalization is now framed around SQL and transactions, without the performance angle.
- Removed from subject 2: procedural SQL and optimizer/index/join-execution basics (now SQLP-only). Denormalization and distributed databases are also absent from the current items.
- Added to subject 2: Top-N, hierarchical queries and self joins, PIVOT/UNPIVOT, regular expressions, and a 관리 구문 group.
- Question count: the official page shows 50 questions (10 + 40) now. I did **not** find a fetched source that states the pre-2024 count, so I make no claim about a change.

Practical note for overlaps: indexes, optimizers and procedural SQL still appear in 정처기 (과목 2) and in interviews, so the unified list keeps them under `jcg` and `interview`, not `sqld`.

---

## 4. Interview CS (derived, no official syllabus)

Sources:
- JaeYeopHan/Interview_Question_for_Beginner (21.9k★): data structures, network, OS, DB, design patterns, algorithms, development basics.
- gyoogle/tech-interview-for-developer (17.7k★): computer architecture, data structures, DB, network, OS, software engineering, algorithms, design patterns, web.
- OSTEP table of contents: virtualization, concurrency, persistence, security.
- Kurose & Ross 8e table of contents: application, transport, network data and control planes, link, wireless, security.

Topics that appear in at least two of the four sources became the interview concepts:

- **Network:** OSI/TCP-IP layers; TCP vs UDP; 3-way/4-way handshake; flow and congestion control; HTTP methods, status codes and versions; HTTP vs HTTPS and the TLS handshake; DNS; what happens when you type a URL; load balancing; CDN (Kurose 2.6); routing (OSPF/BGP, Kurose 5.3–5.4); NAT and IP addressing (Kurose 4.3); symmetric vs public-key cryptography (Kurose 8.2, gyoogle); firewalls (Kurose 8.9); blocking/non-blocking and sync/async.
- **OS:** process vs thread; PCB and context switch; CPU scheduling (FCFS/SJF/SRT/Priority/RR; OSTEP ch. 7–10); system calls and interrupts; IPC; race conditions, mutexes, semaphores, condition variables (OSTEP 28–31); deadlock (OSTEP 32); paging, segmentation and TLB (OSTEP 16–20); virtual memory and page replacement (OSTEP 21–22); cache locality; file systems and journaling (OSTEP 39–42); RAID (OSTEP 38).
- **Database:** keys; joins; normalization and anomalies; indexes and B-Tree/B+Tree; transactions/ACID; isolation levels; locking; SQL vs NoSQL and CAP; stored procedures; SQL injection; Redis/caching; Statement vs PreparedStatement.
- **Data structures and algorithms:** array vs linked list; stack and queue; trees, BST and red-black trees; heap; hash table and collisions; graphs, traversal and MST; trie; sorting (bubble through radix/counting); binary search; DFS/BFS; DP; Dijkstra; bitmasks.
- **Software engineering and language (coding goal):** OOP, SOLID, design patterns (singleton, factory, strategy, observer…), TDD, clean code, functional programming, REST, MVC, Git, JVM and GC, call by value vs call by reference, Spring (DI/IoC), cookies, sessions, JWT and OAuth, CORS, XSS/CSRF.

---

## 5. Unified concept list

264 concept IDs, grouped into 34 modules. Rows in **bold** are used by 2 or more goals (146 concepts). `saaOrder` follows the Maarek course order (section 6). The JSON copy is `02-concepts.json`, which adds a `maarekSection` field for SAA concepts.

### Modules

| Module | Meaning | Main goals |
|---|---|---|
| aws-foundations, aws-iam, aws-ec2, aws-ec2-storage, aws-ha, aws-db, aws-dns, aws-arch, aws-s3, aws-edge, aws-storage, aws-integration, aws-containers, aws-serverless, aws-analytics, aws-ml, aws-monitoring, aws-iam-adv, aws-security, aws-vpc, aws-dr, aws-other | AWS modules, one or more per Maarek section | saa |
| net | Networking fundamentals | saa, jcg, interview |
| web | HTTP, REST, sessions, CORS, OAuth | saa, interview, coding |
| os | Operating systems | jcg, interview |
| sec-fundamentals | Security principles, cryptography, attacks | saa, jcg, interview |
| db-model | Data modeling and normalization | jcg, sqld, interview |
| sql | SQL language | jcg, sqld, coding |
| db-internals | Transactions, indexes, replication, NoSQL | jcg, interview, saa |
| ds, algo | Data structures, algorithms | interview, coding, jcg |
| se | Software engineering (methodology, testing, design) | jcg, interview |
| lang | Programming language concepts | jcg, coding, interview |
| infra | IT trend terms | jcg |

### Strongest overlaps (3+ goals)

- **saa + jcg + interview:**
  - Security and access: `least-privilege`, `authn-vs-authz`, `rbac`, `encryption-at-rest-in-transit`, `symmetric-vs-asymmetric`, `tls-handshake`, `shield-ddos`
  - Networking: `well-known-ports`, `public-vs-private-ip`, `osi-model`, `tcp-vs-udp`, `dns`, `ip-addressing`, `cidr`, `nat`, `route-tables`, `stateful-vs-stateless-firewall`, `vpn-ipsec`, `routing-protocols`
  - Architecture and data: `block-file-object-storage`, `scalability-vs-ha`, `db-replication`, `multi-tier-architecture`, `session-management`, `partitioning`, `sql-vs-nosql`, `backup-strategies`
- **saa + jcg + interview + coding:** `rest-api`, `sql-injection`
- **jcg + sqld + interview (+ coding):** `er-model`, `identifier-keys`, `functional-dependency`, `anomalies`, `normalization`, `integrity-constraints`, `joins`, `window-functions`, `transaction-acid`
- **jcg + interview + coding:** most of `ds`, `algo` (big-o, sorting, binary-search, dfs-bfs), `oop-principles`, `coupling-cohesion`, `design-patterns`, `process-vs-thread`, `race-condition`, `mutex-semaphore`, `deadlock`

### Concept table

| id | title-ko (title-en) | goals | module | saaOrder |
|---|---|---|---|---|
| `aws-global-infrastructure` | AWS 글로벌 인프라(리전·AZ·엣지 로케이션) (AWS global infrastructure (Regions, AZs, edge locations)) | SAA | aws-foundations | 1 |
| `shared-responsibility-model` | 공동 책임 모델 (Shared responsibility model) | SAA | aws-foundations | 2 |
| `iam-users-groups` | IAM 사용자와 그룹 (IAM users and groups) | SAA | aws-iam | 3 |
| `iam-policy` | IAM 정책(JSON 구조) (IAM policies (JSON structure)) | SAA | aws-iam | 4 |
| **`least-privilege`** | 최소 권한 원칙 (Principle of least privilege) | SAA, jcg, interview | aws-iam | 5 |
| **`iam-mfa-root`** | 루트 사용자 보호·비밀번호 정책·MFA (Root user protection, password policy, MFA) | SAA, jcg | aws-iam | 6 |
| `iam-access-keys` | 액세스 키 (Access keys) | SAA | aws-iam | 7 |
| `aws-cli` | AWS CLI (AWS CLI) | SAA | aws-iam | 8 |
| `iam-roles` | IAM 역할(서비스용, EC2 인스턴스 프로파일) (IAM roles for services (EC2 instance profile)) | SAA | aws-iam | 9 |
| `iam-security-tools` | IAM 보안 도구(자격 증명 보고서·Access Advisor) (IAM security tools (Credentials Report, Access Advisor)) | SAA | aws-iam | 10 |
| **`authn-vs-authz`** | 인증과 인가 (Authentication vs authorization) | SAA, jcg, interview | sec-fundamentals | 11 |
| **`rbac`** | 역할 기반 접근 제어 (Role-based access control (RBAC)) | SAA, jcg, interview | sec-fundamentals | 12 |
| `ec2-basics` | EC2 기본(인스턴스 구성·수명 주기) (EC2 basics (instance configuration, lifecycle)) | SAA | aws-ec2 | 13 |
| `ec2-instance-types` | EC2 인스턴스 유형·패밀리·크기 (EC2 instance types, families, sizes) | SAA | aws-ec2 | 14 |
| **`virtualization`** | 가상화·하이퍼바이저·VM과 컨테이너 (Virtualization, hypervisors, VMs vs containers) | SAA, interview | os | 15 |
| `security-groups` | 보안 그룹 (Security groups) | SAA | aws-ec2 | 16 |
| **`well-known-ports`** | 주요 포트(22·80·443·3389 등) (Well-known ports) | SAA, jcg, interview | net | 17 |
| `ssh-and-instance-connect` | SSH·EC2 Instance Connect (SSH and EC2 Instance Connect) | SAA | aws-ec2 | 18 |
| `ec2-user-data` | EC2 사용자 데이터(부트스트랩) (EC2 user data (bootstrapping)) | SAA | aws-ec2 | 19 |
| `ec2-purchasing-options` | EC2 구매 옵션(온디맨드·RI·Savings Plans·스팟·전용) (EC2 purchasing options (On-Demand, RI, Savings Plans, Spot, Dedicated)) | SAA | aws-ec2 | 20 |
| **`public-vs-private-ip`** | 공인 IP와 사설 IP (Public vs private IP) | SAA, jcg, interview | net | 21 |
| `elastic-ip-eni` | 탄력적 IP·ENI (Elastic IP and Elastic Network Interface) | SAA | aws-ec2 | 22 |
| `placement-groups` | 배치 그룹 (Placement groups) | SAA | aws-ec2 | 23 |
| `ec2-hibernate` | EC2 최대 절전 모드 (EC2 hibernate) | SAA | aws-ec2 | 24 |
| `ebs-volumes` | EBS 볼륨·다중 연결 (EBS volumes and Multi-Attach) | SAA | aws-ec2-storage | 25 |
| `ebs-snapshots` | EBS 스냅샷 (EBS snapshots) | SAA | aws-ec2-storage | 26 |
| `ami` | AMI (Amazon Machine Image (AMI)) | SAA | aws-ec2-storage | 27 |
| `instance-store` | 인스턴스 스토어 (EC2 instance store) | SAA | aws-ec2-storage | 28 |
| `ebs-volume-types` | EBS 볼륨 유형·IOPS·처리량 (EBS volume types (SSD vs HDD), IOPS, throughput) | SAA | aws-ec2-storage | 29 |
| `efs` | Amazon EFS (Amazon EFS) | SAA | aws-ec2-storage | 30 |
| **`block-file-object-storage`** | 블록·파일·객체 스토리지(DAS·NAS·SAN) (Block vs file vs object storage (DAS, NAS, SAN)) | SAA, jcg, interview | aws-ec2-storage | 31 |
| **`raid`** | RAID (RAID) | jcg, interview | os |  |
| **`osi-model`** | OSI 7계층·TCP/IP 4계층 (OSI 7-layer and TCP/IP models) | SAA, jcg, interview | net | 32 |
| **`tcp-vs-udp`** | TCP와 UDP (TCP vs UDP) | SAA, jcg, interview | net | 33 |
| **`http-basics`** | HTTP 메서드·상태 코드·버전(1.1·2·3) (HTTP methods, status codes, versions) | SAA, interview, coding | web | 34 |
| **`scalability-vs-ha`** | 확장성과 고가용성 (Scalability vs high availability) | SAA, jcg, interview | aws-ha | 35 |
| **`horizontal-vs-vertical-scaling`** | 수평 확장과 수직 확장 (Horizontal vs vertical scaling) | SAA, interview | aws-ha | 36 |
| **`load-balancing`** | 로드 밸런싱 개념 (Load balancing concepts) | SAA, interview | aws-ha | 37 |
| `elb-types` | ELB 유형(ALB L7·NLB L4·GWLB) (ELB types (ALB L7, NLB L4, GWLB)) | SAA | aws-ha | 38 |
| **`elb-features`** | ELB 기능(고정 세션·교차 영역·SNI·연결 드레이닝) (ELB features (sticky sessions, cross-zone, SNI, connection draining)) | SAA, interview | aws-ha | 39 |
| `auto-scaling-group` | 오토 스케일링 그룹·스케일링 정책 (EC2 Auto Scaling groups and scaling policies) | SAA | aws-ha | 40 |
| `rds` | Amazon RDS(백업·복원 포함) (Amazon RDS (incl. backups and restore)) | SAA | aws-db | 41 |
| **`read-replicas`** | 읽기 전용 복제본 (Read replicas) | SAA, interview | aws-db | 42 |
| `multi-az` | 다중 AZ 배포 (Multi-AZ deployments) | SAA | aws-db | 43 |
| **`db-replication`** | 데이터베이스 복제(동기·비동기) (Database replication (sync vs async)) | SAA, jcg, interview | db-internals | 44 |
| `aurora` | Amazon Aurora·Aurora Serverless (Amazon Aurora and Aurora Serverless) | SAA | aws-db | 45 |
| **`connection-pooling`** | 커넥션 풀·RDS Proxy (Connection pooling and RDS Proxy) | SAA, interview, coding | db-internals | 46 |
| `elasticache` | ElastiCache(Redis·Memcached) (Amazon ElastiCache (Redis, Memcached)) | SAA | aws-db | 47 |
| **`caching-strategies`** | 캐싱 전략(지연 로딩·Write-through·TTL) (Caching strategies (lazy loading, write-through, TTL)) | SAA, interview | aws-db | 48 |
| **`dns`** | DNS 동작 원리 (How DNS works) | SAA, jcg, interview | net | 49 |
| **`dns-record-types`** | DNS 레코드 유형·TTL(A·AAAA·CNAME·Alias) (DNS record types and TTL (A, AAAA, CNAME, Alias)) | SAA, interview | aws-dns | 50 |
| `route53-routing-policies` | Route 53 라우팅 정책·상태 확인 (Route 53 routing policies and health checks) | SAA | aws-dns | 51 |
| **`stateless-vs-stateful`** | 무상태와 상태 유지 (Stateless vs stateful workloads) | SAA, interview, coding | aws-arch | 52 |
| **`multi-tier-architecture`** | 다계층 아키텍처 (Multi-tier architecture) | SAA, jcg, interview | aws-arch | 53 |
| **`session-management`** | 세션 관리(쿠키·세션·토큰) (Session management (cookies, sessions, tokens)) | SAA, jcg, interview | web | 54 |
| `elastic-beanstalk` | Elastic Beanstalk (AWS Elastic Beanstalk) | SAA | aws-arch | 55 |
| `s3-buckets-objects` | S3 버킷과 객체 (S3 buckets and objects) | SAA | aws-s3 | 56 |
| `resource-based-policy` | 리소스 기반 정책 (Resource-based policies) | SAA | aws-iam | 57 |
| `s3-bucket-policy` | S3 버킷 정책·퍼블릭 액세스 차단·미리 서명된 URL·액세스 포인트 (S3 bucket policies, Block Public Access, pre-signed URLs, Access Points) | SAA | aws-s3 | 58 |
| `s3-versioning-replication` | S3 버전 관리·복제(CRR·SRR) (S3 versioning and replication (CRR, SRR)) | SAA | aws-s3 | 59 |
| `s3-storage-classes` | S3 스토리지 클래스·Glacier (S3 storage classes and Glacier) | SAA | aws-s3 | 60 |
| `s3-lifecycle` | S3 수명 주기 규칙 (S3 lifecycle rules) | SAA | aws-s3 | 61 |
| `s3-advanced` | S3 고급(요청자 지불·이벤트 알림·멀티파트·전송 가속) (S3 advanced (Requester Pays, event notifications, multipart, Transfer Acceleration)) | SAA | aws-s3 | 62 |
| `s3-encryption` | S3 암호화(SSE-S3·SSE-KMS·SSE-C) (S3 encryption (SSE-S3, SSE-KMS, SSE-C)) | SAA | aws-s3 | 63 |
| **`cors`** | CORS (Cross-Origin Resource Sharing (CORS)) | SAA, interview, coding | web | 64 |
| `s3-object-lock` | S3 객체 잠금·Glacier 볼트 잠금 (S3 Object Lock and Glacier Vault Lock) | SAA | aws-s3 | 65 |
| **`cdn`** | CDN 개념 (Content delivery network (CDN)) | SAA, interview | net | 66 |
| `cloudfront` | Amazon CloudFront(OAC 포함) (Amazon CloudFront (incl. OAC)) | SAA | aws-edge | 67 |
| `global-accelerator` | AWS Global Accelerator·애니캐스트 (AWS Global Accelerator and Anycast IP) | SAA | aws-edge | 68 |
| `snow-family` | AWS Snow Family (AWS Snow Family) | SAA | aws-storage | 69 |
| `fsx` | Amazon FSx (Amazon FSx) | SAA | aws-storage | 70 |
| `hybrid-storage-transfer` | 하이브리드 스토리지·전송(Storage Gateway·Transfer Family·DataSync) (Hybrid storage and transfer (Storage Gateway, Transfer Family, DataSync)) | SAA | aws-storage | 71 |
| **`message-queue`** | 메시지 큐 (Message queues) | SAA, interview | aws-integration | 72 |
| **`pub-sub`** | 발행/구독 (Publish/subscribe) | SAA, interview | aws-integration | 73 |
| `sqs` | Amazon SQS(가시성 타임아웃·DLQ·FIFO) (Amazon SQS (visibility timeout, DLQ, FIFO)) | SAA | aws-integration | 74 |
| `sns` | Amazon SNS (Amazon SNS) | SAA | aws-integration | 75 |
| `fan-out` | 팬아웃 패턴(SNS+SQS) (Fan-out pattern (SNS + SQS)) | SAA | aws-integration | 76 |
| `kinesis` | Kinesis Data Streams·Data Firehose (Kinesis Data Streams and Data Firehose) | SAA | aws-integration | 77 |
| `amazon-mq` | Amazon MQ (Amazon MQ) | SAA | aws-integration | 78 |
| **`containers-docker`** | 컨테이너와 도커 (Containers and Docker) | SAA, interview, coding | aws-containers | 79 |
| `ecs-fargate` | Amazon ECS·Fargate·ECR (Amazon ECS, Fargate, ECR) | SAA | aws-containers | 80 |
| `eks` | Amazon EKS (Amazon EKS) | SAA | aws-containers | 81 |
| **`serverless`** | 서버리스 개념 (Serverless concepts) | SAA, interview | aws-serverless | 82 |
| `lambda` | AWS Lambda(제한·동시성·메모리) (AWS Lambda (limits, concurrency, memory sizing)) | SAA | aws-serverless | 83 |
| `dynamodb` | Amazon DynamoDB(용량 모드 RCU·WCU) (Amazon DynamoDB (capacity modes, RCU/WCU)) | SAA | aws-serverless | 84 |
| `dynamodb-features` | DynamoDB DAX·Streams·글로벌 테이블 (DynamoDB DAX, Streams, global tables) | SAA | aws-serverless | 85 |
| **`partitioning`** | 파티셔닝·샤딩 (Partitioning and sharding) | SAA, jcg, interview | db-internals | 86 |
| `api-gateway` | Amazon API Gateway (Amazon API Gateway) | SAA | aws-serverless | 87 |
| **`rest-api`** | REST API (REST API design) | SAA, jcg, interview, coding | web | 88 |
| `step-functions` | AWS Step Functions (AWS Step Functions) | SAA | aws-serverless | 89 |
| `cognito` | Amazon Cognito (Amazon Cognito) | SAA | aws-serverless | 90 |
| **`event-driven-architecture`** | 이벤트 기반 아키텍처 (Event-driven architecture) | SAA, interview | aws-arch | 91 |
| **`microservices`** | 마이크로서비스 아키텍처 (Microservices architecture) | SAA, interview | aws-arch | 92 |
| **`sql-vs-nosql`** | 관계형과 NoSQL(키-값·문서·컬럼·그래프) (Relational vs NoSQL (key-value, document, wide-column, graph)) | SAA, jcg, interview | db-internals | 93 |
| `aws-db-selection` | AWS 데이터베이스 선택(DocumentDB·Neptune·Keyspaces 포함) (Choosing an AWS database (incl. DocumentDB, Neptune, Keyspaces)) | SAA | aws-db | 94 |
| `athena` | Amazon Athena (Amazon Athena) | SAA | aws-analytics | 95 |
| `redshift` | Amazon Redshift (Amazon Redshift) | SAA | aws-analytics | 96 |
| **`row-vs-columnar`** | 행 기반과 열 기반 저장(Parquet) (Row vs columnar storage (Parquet)) | SAA, interview | aws-analytics | 97 |
| `emr` | Amazon EMR (Amazon EMR) | SAA | aws-analytics | 98 |
| `glue-lake-formation` | AWS Glue·Lake Formation·데이터 레이크 (AWS Glue, Lake Formation, data lakes) | SAA | aws-analytics | 99 |
| **`etl`** | ETL (Extract, transform, load (ETL)) | SAA, jcg | aws-analytics | 100 |
| `analytics-other` | OpenSearch·MSK·Amazon Quick (OpenSearch Service, MSK, Amazon Quick) | SAA | aws-analytics | 101 |
| `ml-services` | AWS ML·AI 서비스(SageMaker AI·Rekognition·Comprehend 등) (AWS ML/AI services (SageMaker AI, Rekognition, Comprehend, ...)) | SAA | aws-ml | 102 |
| `cloudwatch` | CloudWatch 지표·알람·로그 (CloudWatch metrics, alarms, logs) | SAA | aws-monitoring | 103 |
| `eventbridge` | Amazon EventBridge (Amazon EventBridge) | SAA | aws-monitoring | 104 |
| `cloudtrail` | AWS CloudTrail (AWS CloudTrail) | SAA | aws-monitoring | 105 |
| `aws-config` | AWS Config (AWS Config) | SAA | aws-monitoring | 106 |
| `x-ray` | AWS X-Ray (AWS X-Ray) | SAA | aws-monitoring | 107 |
| **`logging-monitoring`** | 로그 분석·모니터링(APM) (Logging and monitoring (APM)) | jcg, interview | se |  |
| `organizations-scp` | Organizations·SCP·Control Tower (AWS Organizations, SCPs, Control Tower) | SAA | aws-iam-adv | 108 |
| `iam-policy-evaluation` | IAM 정책 평가 로직·조건·권한 경계 (IAM policy evaluation, conditions, permission boundaries) | SAA | aws-iam-adv | 109 |
| `sts-assume-role` | STS·역할 전환·교차 계정 접근 (STS, role switching, cross-account access) | SAA | aws-iam-adv | 110 |
| **`identity-federation`** | ID 페더레이션(SAML·OIDC·Directory Service) (Identity federation (SAML, OIDC, Directory Service)) | SAA, interview | aws-iam-adv | 111 |
| `iam-identity-center` | IAM Identity Center (AWS IAM Identity Center) | SAA | aws-iam-adv | 112 |
| **`oauth-jwt`** | OAuth·JWT (OAuth and JWT) | interview, coding | web |  |
| **`encryption-at-rest-in-transit`** | 저장 중·전송 중 암호화 (Encryption at rest and in transit) | SAA, jcg, interview | sec-fundamentals | 113 |
| **`symmetric-vs-asymmetric`** | 대칭키와 공개키 암호 (Symmetric vs asymmetric encryption) | SAA, jcg, interview | sec-fundamentals | 114 |
| **`hashing`** | 암호학적 해시 (Cryptographic hashing) | jcg, interview, coding | sec-fundamentals |  |
| **`tls-handshake`** | TLS/HTTPS 핸드셰이크 (TLS/HTTPS handshake) | SAA, jcg, interview | net | 115 |
| `kms` | AWS KMS(봉투 암호화·CloudHSM 비교) (AWS KMS (envelope encryption, vs CloudHSM)) | SAA | aws-security | 116 |
| `kms-key-policy-rotation` | KMS 키 정책·키 교체 (KMS key policies and key rotation) | SAA | aws-security | 117 |
| `ssm-parameter-store` | SSM Parameter Store (SSM Parameter Store) | SAA | aws-security | 118 |
| `secrets-manager` | AWS Secrets Manager (AWS Secrets Manager) | SAA | aws-security | 119 |
| `acm` | AWS Certificate Manager (AWS Certificate Manager (ACM)) | SAA | aws-security | 120 |
| `waf` | AWS WAF·Firewall Manager (AWS WAF and Firewall Manager) | SAA | aws-security | 121 |
| **`shield-ddos`** | AWS Shield·DDoS 방어 (AWS Shield and DDoS protection) | SAA, jcg, interview | aws-security | 122 |
| `threat-detection-services` | GuardDuty·Inspector·Macie (GuardDuty, Inspector, Macie) | SAA | aws-security | 123 |
| **`sql-injection`** | SQL 인젝션 (SQL injection) | SAA, jcg, interview, coding | sec-fundamentals | 124 |
| **`xss-csrf`** | XSS·CSRF (XSS and CSRF) | jcg, interview, coding | sec-fundamentals |  |
| **`attack-types`** | 서비스 공격 유형(DoS·스푸핑·스니핑 등) (Common attack types (DoS, spoofing, sniffing, ...)) | jcg, interview | sec-fundamentals |  |
| **`secure-coding`** | 시큐어 코딩·Secure SDLC(입력 검증·에러 처리) (Secure coding and Secure SDLC (input validation, error handling)) | jcg, interview, coding | sec-fundamentals |  |
| **`ip-addressing`** | IPv4·IPv6 주소 체계 (IPv4 and IPv6 addressing) | SAA, jcg, interview | net | 125 |
| **`cidr`** | CIDR·서브넷 마스크 (CIDR and subnet masks) | SAA, jcg, interview | net | 126 |
| `vpc` | Amazon VPC (Amazon VPC) | SAA | aws-vpc | 127 |
| `subnets-public-private` | 퍼블릭·프라이빗 서브넷·인터넷 게이트웨이·배스천 (Public/private subnets, internet gateway, bastion host) | SAA | aws-vpc | 128 |
| **`route-tables`** | 라우팅 테이블 (Route tables) | SAA, jcg, interview | aws-vpc | 129 |
| **`nat`** | NAT 개념 (Network address translation (NAT)) | SAA, jcg, interview | net | 130 |
| `nat-gateway` | NAT 게이트웨이와 NAT 인스턴스 (NAT gateway vs NAT instance) | SAA | aws-vpc | 131 |
| `nacl` | 네트워크 ACL (Network ACLs) | SAA | aws-vpc | 132 |
| **`stateful-vs-stateless-firewall`** | 상태 기반·비상태 방화벽 (Stateful vs stateless firewalls) | SAA, jcg, interview | net | 133 |
| `vpc-peering` | VPC 피어링 (VPC peering) | SAA | aws-vpc | 134 |
| `vpc-endpoints` | VPC 엔드포인트·PrivateLink (VPC endpoints and PrivateLink) | SAA | aws-vpc | 135 |
| `vpc-flow-logs` | VPC 흐름 로그 (VPC Flow Logs) | SAA | aws-vpc | 136 |
| **`vpn-ipsec`** | VPN·IPsec (VPN and IPsec) | SAA, jcg, interview | net | 137 |
| `site-to-site-vpn` | Site-to-Site VPN·Client VPN (Site-to-Site VPN and Client VPN) | SAA | aws-vpc | 138 |
| **`routing-protocols`** | 라우팅 프로토콜(RIP·OSPF·BGP) (Routing protocols (RIP, OSPF, BGP)) | SAA, jcg, interview | net | 139 |
| `direct-connect` | AWS Direct Connect (AWS Direct Connect) | SAA | aws-vpc | 140 |
| `transit-gateway` | AWS Transit Gateway (AWS Transit Gateway) | SAA | aws-vpc | 141 |
| `network-firewall` | AWS Network Firewall (AWS Network Firewall) | SAA | aws-vpc | 142 |
| `data-transfer-costs` | 네트워크 데이터 전송 비용 (Network data transfer costs) | SAA | aws-vpc | 143 |
| **`dr-strategies`** | 재해 복구 전략과 RPO·RTO (DR strategies and RPO/RTO) | SAA, interview | aws-dr | 144 |
| **`backup-strategies`** | 백업 방식(전체·증분·차등) (Backup types (full, incremental, differential)) | SAA, jcg, interview | db-internals | 145 |
| `dms` | AWS DMS·SCT(동종·이종 마이그레이션) (AWS DMS and SCT (homogeneous vs heterogeneous migration)) | SAA | aws-dr | 146 |
| `application-migration-service` | Application Migration Service·Discovery Service (Application Migration Service and Application Discovery Service) | SAA | aws-dr | 147 |
| `aws-backup` | AWS Backup (AWS Backup) | SAA | aws-dr | 148 |
| **`immutable-infrastructure`** | 불변 인프라 (Immutable infrastructure) | SAA, interview | aws-arch | 149 |
| **`service-quotas-throttling`** | 서비스 할당량·스로틀링 (Service quotas and throttling) | SAA, interview | aws-arch | 150 |
| **`cloudformation`** | CloudFormation·IaC (CloudFormation and infrastructure as code) | SAA, interview | aws-other | 151 |
| `systems-manager` | Systems Manager(Session Manager 포함) (AWS Systems Manager (incl. Session Manager)) | SAA | aws-other | 152 |
| `other-compute` | AWS Batch·Outposts·Wavelength (AWS Batch, Outposts, Wavelength) | SAA | aws-other | 153 |
| `cost-management` | 비용 관리(Cost Explorer·Budgets·CUR·태그·Compute Optimizer) (Cost management (Cost Explorer, Budgets, CUR, tags, Compute Optimizer)) | SAA | aws-other | 154 |
| `well-architected` | Well-Architected 프레임워크 (AWS Well-Architected Framework) | SAA | aws-other | 155 |
| **`tcp-handshake`** | TCP 3-way·4-way 핸드셰이크 (TCP 3-way and 4-way handshake) | jcg, interview | net |  |
| `tcp-flow-congestion-control` | TCP 흐름 제어·혼잡 제어 (TCP flow control and congestion control) | interview | net |  |
| `web-request-flow` | URL 입력부터 응답까지 (What happens when you type a URL) | interview | web |  |
| **`network-devices`** | 네트워크 장비·ARP(허브·스위치·라우터) (Network devices and ARP (hub, switch, router)) | jcg, interview | net |  |
| **`sync-async-blocking`** | 동기/비동기·블로킹/논블로킹 (Sync vs async, blocking vs non-blocking) | interview, coding | os |  |
| **`os-overview`** | 운영체제 개념과 종류 (Operating system concepts and types) | jcg, interview | os |  |
| **`process-vs-thread`** | 프로세스와 스레드 (Process vs thread) | jcg, interview, coding | os |  |
| **`process-states-pcb`** | 프로세스 상태·PCB·문맥 교환 (Process states, PCB, context switch) | jcg, interview | os |  |
| **`cpu-scheduling`** | CPU 스케줄링(FCFS·SJF·RR·HRN 등) (CPU scheduling (FCFS, SJF, RR, HRN, ...)) | jcg, interview | os |  |
| `system-call-interrupt` | 시스템 콜과 인터럽트 (System calls and interrupts) | interview | os |  |
| `ipc` | 프로세스 간 통신 (Inter-process communication (IPC)) | interview | os |  |
| **`race-condition`** | 경쟁 조건·임계 구역 (Race conditions and critical sections) | jcg, interview, coding | os |  |
| **`mutex-semaphore`** | 뮤텍스와 세마포어 (Mutex and semaphore) | jcg, interview, coding | os |  |
| **`deadlock`** | 교착 상태 (Deadlock) | jcg, interview, coding | os |  |
| **`memory-management`** | 메모리 관리(배치 전략·페이징·세그먼테이션·TLB) (Memory management (placement, paging, segmentation, TLB)) | jcg, interview | os |  |
| **`virtual-memory`** | 가상 메모리 (Virtual memory) | jcg, interview | os |  |
| **`page-replacement`** | 페이지 교체·스레싱(FIFO·LRU·LFU·OPT) (Page replacement and thrashing (FIFO, LRU, LFU, OPT)) | jcg, interview | os |  |
| **`locality-cache`** | 지역성과 캐시 메모리 (Locality and cache memory) | jcg, interview | os |  |
| `file-system` | 파일 시스템 (File systems) | interview | os |  |
| **`linux-shell`** | 리눅스 명령·권한·환경 변수·쉘 스크립트 (Linux commands, permissions, env vars, shell scripts) | jcg, interview, coding | os |  |
| **`data-model-overview`** | 데이터 모델 개념(개념·논리·물리) (Data model overview (conceptual, logical, physical)) | jcg, sqld | db-model |  |
| **`er-model`** | E-R 모델 (Entity-relationship (E-R) model) | jcg, sqld, interview | db-model |  |
| **`entity-attribute-relationship`** | 엔터티·속성·관계(카디널리티·선택성) (Entity, attribute, relationship (cardinality, optionality)) | jcg, sqld | db-model |  |
| **`identifier-keys`** | 식별자와 키(기본·후보·대체·외래·본질·인조) (Identifiers and keys (primary, candidate, alternate, foreign, natural, surrogate)) | jcg, sqld, interview | db-model |  |
| **`functional-dependency`** | 함수 종속 (Functional dependency) | jcg, sqld, interview | db-model |  |
| **`anomalies`** | 이상 현상(삽입·삭제·갱신) (Anomalies (insert, delete, update)) | jcg, sqld, interview | db-model |  |
| **`normalization`** | 정규화(1NF~BCNF) (Normalization (1NF to BCNF)) | jcg, sqld, interview | db-model |  |
| **`denormalization`** | 반정규화 (Denormalization) | jcg, interview | db-model |  |
| **`null-handling`** | NULL 속성과 처리 (NULL attributes and handling) | jcg, sqld, coding | db-model |  |
| **`integrity-constraints`** | 무결성 제약 조건 (Integrity constraints) | jcg, sqld, interview | db-model |  |
| **`relational-model`** | 관계 데이터 모델(릴레이션·튜플·도메인) (Relational model (relation, tuple, domain)) | jcg, sqld | db-model |  |
| `relational-algebra` | 관계 대수와 관계 해석 (Relational algebra and calculus) | jcg | db-model |  |
| **`view-catalog`** | 뷰·시스템 카탈로그 (Views and system catalog) | jcg, interview | db-model |  |
| **`distributed-db`** | 분산 데이터베이스 (Distributed databases) | jcg, interview | db-internals |  |
| **`ddl`** | DDL(CREATE·ALTER·DROP) (DDL) | jcg, sqld, coding | sql |  |
| **`dml`** | DML(INSERT·UPDATE·DELETE·MERGE) (DML) | jcg, sqld, coding | sql |  |
| **`dcl`** | DCL(GRANT·REVOKE) (DCL) | jcg, sqld | sql |  |
| **`tcl`** | TCL(COMMIT·ROLLBACK·SAVEPOINT) (TCL) | jcg, sqld | sql |  |
| **`select-basics`** | SELECT·WHERE·ORDER BY (SELECT, WHERE, ORDER BY) | jcg, sqld, coding | sql |  |
| **`sql-functions`** | SQL 함수(문자·숫자·날짜·변환·NULL 함수) (SQL single-row functions (string, number, date, conversion, NULL)) | jcg, sqld | sql |  |
| **`group-by-having`** | GROUP BY·HAVING·집계 함수 (GROUP BY, HAVING, aggregate functions) | jcg, sqld, coding | sql |  |
| **`joins`** | 조인(INNER·OUTER·CROSS·NATURAL, ANSI 표준 조인) (Joins (inner, outer, cross, natural; ANSI syntax)) | jcg, sqld, interview, coding | sql |  |
| **`subqueries`** | 서브쿼리 (Subqueries) | jcg, sqld, coding | sql |  |
| **`set-operators`** | 집합 연산자(UNION·INTERSECT·MINUS) (Set operators (UNION, INTERSECT, MINUS)) | jcg, sqld | sql |  |
| **`group-functions-rollup`** | 그룹 함수(ROLLUP·CUBE·GROUPING SETS) (Group functions (ROLLUP, CUBE, GROUPING SETS)) | jcg, sqld | sql |  |
| **`window-functions`** | 윈도우 함수 (Window functions) | jcg, sqld, interview, coding | sql |  |
| `top-n` | Top N 쿼리(ROWNUM·FETCH FIRST) (Top-N queries) | sqld | sql |  |
| `hierarchical-query` | 계층형 쿼리·셀프 조인 (Hierarchical queries and self joins) | sqld | sql |  |
| `pivot-unpivot` | PIVOT·UNPIVOT (PIVOT and UNPIVOT) | sqld | sql |  |
| **`regex-sql`** | SQL 정규 표현식(REGEXP 함수) (Regular expressions in SQL (REGEXP functions)) | sqld, coding | sql |  |
| **`procedural-sql`** | 절차형 SQL(프로시저·트리거·사용자 정의 함수) (Procedural SQL (procedures, triggers, UDFs)) | jcg, interview | sql |  |
| **`sql-tuning`** | SQL 성능 튜닝·실행 계획 (SQL tuning and execution plans) | jcg, interview | sql |  |
| **`transaction-acid`** | 트랜잭션·ACID·트랜잭션 상태 (Transactions, ACID, transaction states) | jcg, sqld, interview, coding | db-internals |  |
| **`isolation-levels`** | 트랜잭션 격리 수준 (Transaction isolation levels) | interview, coding | db-internals |  |
| **`concurrency-control-locking`** | 동시성 제어·로킹 (Concurrency control and locking) | jcg, interview | db-internals |  |
| `db-recovery` | 회복 기법(로그·체크포인트) (Database recovery (log, checkpoint)) | jcg | db-internals |  |
| `cap-theorem` | CAP 정리 (CAP theorem) | interview | db-internals |  |
| **`index`** | 인덱스 (Indexes) | jcg, interview, coding | db-internals |  |
| **`btree`** | B-Tree·B+Tree (B-Tree and B+Tree) | jcg, interview | ds |  |
| **`array-vs-linked-list`** | 배열과 연결 리스트 (Array vs linked list) | jcg, interview, coding | ds |  |
| **`stack-queue`** | 스택과 큐 (Stack and queue) | jcg, interview, coding | ds |  |
| **`tree-basics`** | 트리·이진 트리·순회 (Trees, binary trees, traversal) | jcg, interview, coding | ds |  |
| **`bst`** | 이진 탐색 트리·균형 트리(AVL·레드-블랙) (Binary search tree and balanced trees (AVL, red-black)) | jcg, interview, coding | ds |  |
| **`heap-priority-queue`** | 힙과 우선순위 큐 (Heap and priority queue) | jcg, interview, coding | ds |  |
| **`hash-table`** | 해시 테이블·충돌 해결 (Hash table and collision resolution) | jcg, interview, coding | ds |  |
| **`graph`** | 그래프 표현(인접 행렬·리스트) (Graph representation (adjacency matrix/list)) | jcg, interview, coding | ds |  |
| **`trie`** | 트라이 (Trie) | interview, coding | ds |  |
| **`big-o`** | 시간·공간 복잡도(Big-O) (Time and space complexity (Big-O)) | jcg, interview, coding | algo |  |
| **`sorting`** | 정렬(버블·선택·삽입·퀵·병합·힙·기수·계수) (Sorting (bubble, selection, insertion, quick, merge, heap, radix, counting)) | jcg, interview, coding | algo |  |
| **`binary-search`** | 이분 탐색 (Binary search) | jcg, interview, coding | algo |  |
| **`dfs-bfs`** | DFS·BFS (DFS and BFS) | jcg, interview, coding | algo |  |
| **`graph-algorithms`** | 최단 경로·최소 신장 트리(다익스트라·크루스칼·프림) (Shortest path and MST (Dijkstra, Kruskal, Prim)) | interview, coding | algo |  |
| **`dynamic-programming`** | 동적 계획법 (Dynamic programming) | interview, coding | algo |  |
| **`greedy`** | 탐욕 알고리즘 (Greedy algorithms) | interview, coding | algo |  |
| **`recursion`** | 재귀 (Recursion) | interview, coding | algo |  |
| `two-pointers-sliding-window` | 투 포인터·슬라이딩 윈도우 (Two pointers and sliding window) | coding | algo |  |
| **`sdlc-models`** | 생명주기 모델(폭포수·나선형·애자일) (SDLC models (waterfall, spiral, agile)) | jcg, interview | se |  |
| **`agile-scrum`** | 애자일·스크럼·XP (Agile, Scrum, XP) | jcg, interview | se |  |
| `requirements-engineering` | 요구공학·요구사항 분석 (Requirements engineering and analysis) | jcg | se |  |
| **`uml`** | UML 다이어그램 (UML diagrams) | jcg, interview | se |  |
| **`oop-principles`** | 객체지향(캡슐화·상속·다형성·추상화) (OOP (encapsulation, inheritance, polymorphism, abstraction)) | jcg, interview, coding | se |  |
| **`solid`** | SOLID 원칙 (SOLID principles) | interview, coding | se |  |
| **`coupling-cohesion`** | 결합도와 응집도 (Coupling and cohesion) | jcg, interview, coding | se |  |
| **`design-patterns`** | 디자인 패턴(GoF) (Design patterns (GoF)) | jcg, interview, coding | se |  |
| **`architecture-patterns`** | 아키텍처 패턴(계층·MVC·클라이언트-서버) (Architecture patterns (layered, MVC, client-server)) | jcg, interview | se |  |
| `ui-design` | UI 설계(UI 지침·스토리보드·목업) (UI design (guidelines, storyboard, mockup)) | jcg | se |  |
| `interface-design-middleware` | 인터페이스 설계·미들웨어 (Interface design and middleware) | jcg | se |  |
| `cost-estimation` | 비용 산정(COCOMO·기능 점수) (Cost estimation (COCOMO, function points)) | jcg | se |  |
| **`test-levels`** | 테스트 레벨·TDD(단위·통합·시스템·인수) (Test levels and TDD (unit, integration, system, acceptance)) | jcg, interview, coding | se |  |
| **`test-techniques`** | 테스트 기법·테스트 오라클·자동화 도구 (Test techniques (black/white-box), test oracles, automation tools) | jcg, interview | se |  |
| **`refactoring-clean-code`** | 리팩토링·클린 코드 (Refactoring and clean code) | jcg, interview, coding | se |  |
| **`version-control-git`** | 형상·버전 관리(Git) (Configuration and version control (Git)) | jcg, interview, coding | se |  |
| **`ci-cd`** | CI/CD·빌드 자동화 (CI/CD and build automation) | jcg, interview, coding | se |  |
| `sw-quality-standards` | 소프트웨어 품질 표준(ISO/IEC 9126·SQuaRE) (Software quality standards (ISO/IEC 9126, SQuaRE)) | jcg | se |  |
| `it-trends` | IT 신기술 용어(네트워크·SW·HW·DB) (IT trend terms (network, SW, HW, DB)) | jcg | infra |  |
| **`data-types-variables`** | 데이터 타입·변수·연산자 (Data types, variables, operators) | jcg, coding | lang |  |
| **`programming-paradigms`** | 프로그래밍 패러다임(절차·객체·함수·선언형) (Programming paradigms (procedural, OO, functional, declarative)) | jcg, interview, coding | lang |  |
| **`exception-handling`** | 예외 처리 (Exception handling) | jcg, interview, coding | lang |  |
| **`call-by-value-reference`** | 값 전달과 참조 전달 (Call by value vs call by reference) | interview, coding | lang |  |
| **`jvm-gc`** | JVM·가비지 컬렉션 (JVM and garbage collection) | interview, coding | lang |  |
| **`spring-di-ioc`** | 스프링 프레임워크(DI·IoC) (Spring framework (DI, IoC)) | jcg, interview, coding | lang |  |
| **`batch-program`** | 배치 프로그램 (Batch programs) | jcg, coding | lang |  |

---

## 6. SAA order: Maarek course sections

Udemy (and its Business mirror and Class Central) returned **403**, so the official course page could not be opened. The list below is from a **third-party mirror** of the course page for the "2025" edition: 33 sections, with "IAM & AWS CLI" at 19 lectures and "EC2 Fundamentals" at 17. A separate search result agreed on those two section names and lecture counts. Section titles may differ slightly in the current 2026 edition. The order matches the one Naim gave.

| # | Section (mirror) | Concepts (`saaOrder` range follows this order) |
|---|---|---|
| 1–2 | Introduction; Code & Slides | — |
| 3 | Getting started with AWS | aws-global-infrastructure, shared-responsibility-model |
| 4 | IAM & AWS CLI | iam-users-groups … rbac |
| 5 | EC2 Fundamentals | ec2-basics … ec2-purchasing-options |
| 6 | EC2 – Solutions Architect Associate Level | public-vs-private-ip, elastic-ip-eni, placement-groups, ec2-hibernate |
| 7 | EC2 Instance Storage | ebs-*, ami, instance-store, efs, block-file-object-storage |
| 8 | High Availability and Scalability: ELB & ASG | osi-model, tcp-vs-udp, http-basics, scaling, elb-*, auto-scaling-group |
| 9 | AWS Fundamentals: RDS + Aurora + ElastiCache | rds … caching-strategies |
| 10 | Route 53 | dns, dns-record-types, route53-routing-policies |
| 11 | Classic Solutions Architecture Discussions | stateless-vs-stateful, multi-tier-architecture, session-management, elastic-beanstalk |
| 12–14 | Amazon S3 Introduction / Advanced / Security | s3-*, resource-based-policy, cors |
| 15 | CloudFront & AWS Global Accelerator | cdn, cloudfront, global-accelerator |
| 16 | AWS Storage Extras | snow-family, fsx, hybrid-storage-transfer |
| 17 | Decoupling applications: SQS, SNS, Kinesis, Active MQ | message-queue … amazon-mq |
| 18 | Containers on AWS: ECS, Fargate, ECR & EKS | containers-docker, ecs-fargate, eks |
| 19–20 | Serverless Overviews / Serverless Solution Architecture Discussions | serverless … cognito, event-driven-architecture, microservices |
| 21 | Databases in AWS | sql-vs-nosql, aws-db-selection |
| 22 | Data & Analytics | athena … analytics-other |
| 23 | Machine Learning | ml-services |
| 24 | AWS Monitoring & Audit: CloudWatch, CloudTrail & Config | cloudwatch … x-ray |
| 25 | Identity and Access Management (IAM) – Advanced | organizations-scp … iam-identity-center |
| 26 | AWS Security & Encryption: KMS, SSM Parameter Store, Shield, WAF | encryption, kms, secrets, waf, shield, sql-injection … |
| 27 | Networking – VPC | ip-addressing, cidr, vpc … data-transfer-costs |
| 28 | Disaster Recovery & Migrations | dr-strategies, backup-strategies, dms, application-migration-service, aws-backup |
| 29 | More Solution Architectures | immutable-infrastructure, service-quotas-throttling |
| 30 | Other Services | cloudformation, systems-manager, other-compute, cost-management |
| 31 | WhitePapers and Architectures | well-architected |
| 32–33 | Preparing for the Exam; Congratulations | — |

My placement of general concepts inside sections is my own mapping, not taken from the course. For example, `osi-model` is placed at section 8 because ALB is L7 and NLB is L4, and `systems-manager` (Session Manager) is placed at section 30. Where X-Ray, EventBridge and Cognito sit in the actual lectures was not verified.

---

## Sources

**AWS SAA-C03 (official)**
- Exam guide overview: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html
- Domain 1: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html
- Domain 2: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html
- Domain 3: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html
- Domain 4: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html
- In-scope services: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html
- Out-of-scope services: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-out-of-scope-services.html
- Revisions: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-revisions.html
- Technologies and concepts: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-technologies-concepts.html
- Service mentions (short names): https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-service-mentions.html
- Certification page (130 min, 65 Q, 150 USD, languages): https://aws.amazon.com/certification/certified-solutions-architect-associate/

**Maarek course order**
- Udemy course page (403, not readable): https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/
- Third-party mirror with the section list (**secondary**, 2025 edition): https://premium-course-hub.netlify.app/udemy-course/ultimate-aws-certified-solutions-architect-associate-2025-214

**정보처리기사**
- Q-Net 종목 시험정보 (official; 2026 format and pass mark): https://www.q-net.or.kr/crf005.do?gId=&gSite=Q&id=crf00503s02&jmCd=1320&jmInfoDivCcd=B0&jmNm=%EC%A0%95%EB%B3%B4%EC%B2%98%EB%A6%AC%EA%B8%B0%EC%82%AC
- Q-Net notice of 2026-10-08 on the 2027 changes (official; PDF attachment not opened): https://www.q-net.or.kr/man004.do?ARTL_SEQ=5278328&BOARD_ID=Q001&gSite=Q&id=man00402
- IT위키 「정보처리기사/2027년 출제기준」 (**secondary**; transcription of 출제기준 2027.1.1–2029.12.31): https://www.itwiki.kr/w/%EC%A0%95%EB%B3%B4%EC%B2%98%EB%A6%AC%EA%B8%B0%EC%82%AC/2027%EB%85%84_%EC%B6%9C%EC%A0%9C%EA%B8%B0%EC%A4%80
- tilnote, pass mark and 2027 format (**secondary**): https://tilnote.io/pages/6b26c660c5fc303fbd25c09e
- Not fetched: the 출제기준 file itself (Q-Net 출제기준 자료실, "정보처리기사 출제기준(2027.1.1 ~ 2029.12.31)").

**SQLD**
- KDATA dataq.or.kr SQLD page (official): https://www.dataq.or.kr/www/sub/a_04.do
- IT위키 「SQL 개발자 교본」 (**secondary**; 2024 scope comparison): https://itwiki.kr/w/SQL_%EA%B0%9C%EB%B0%9C%EC%9E%90_%EA%B5%90%EB%B3%B8

**Interview CS (derived)**
- https://github.com/JaeYeopHan/Interview_Question_for_Beginner
- https://github.com/gyoogle/tech-interview-for-developer
- OSTEP table of contents: https://pages.cs.wisc.edu/~remzi/OSTEP/
- Kurose & Ross 8e table of contents (Pearson): https://www.pearson.com/en-us/subject-catalog/p/computer-networking/P200000003334/9780135928615
