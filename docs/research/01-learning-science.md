# 01 · Learning science for cs-study

Scope: evidence behind the study method in `hub/study/learning-method.md` (retrieval, spacing 1d/1w/1m, teach-back, drawing, no re-reading). Every claim below comes from a source opened during this research run (Dec 31, 2026) and is listed under Sources. Anything I could not open is marked **unverified** and is not used in the recommendations.

## Recommendations for the app

1. **Recall before reveal, always typed.** Every card and quiz item asks Naim to type (or write) an answer *before* showing it. Retrieval beats restudy [Rowland 2014; Rawson et al. 2013 via Dunlosky et al. 2023]. Writing the answer makes the retrieval attempt complete and makes self-scoring easier [Dunlosky et al. 2023, citing Tauber et al. 2018].
2. **Default to recall formats, not recognition.** Cards are cued recall ("What does an S3 lifecycle rule do?") or cloze. Multiple choice is kept for mock exams that mirror the real test. Initial recall tests give larger benefits than recognition tests [Rowland 2014].
3. **Successive relearning loop.** In a session, a missed card goes to the back of the queue until it is recalled correctly once; then it comes back in later sessions on separate days (at least 3) [Dunlosky et al. 2023; Rawson et al. 2013]. FSRS's Again → relearning step implements the in-session part.
4. **Schedule with FSRS via `ts-fsrs`, desired retention 0.90 to start.** FSRS models each card's difficulty, stability and retrievability and fits parameters to the learner's own history; the FSRS docs call 70–97% reasonable, and higher retention means more reviews per day [FSRS wiki, ABC of FSRS]. `ts-fsrs` is MIT, v6.0.1, Node ≥ 24 [ts-fsrs package.json].
5. **Self-scoring guardrail.** Show the typed answer next to the model answer with the key points as a checklist; "Good" only if every key point is there. Overconfident self-scoring drops items too early and hurts retention [Dunlosky et al. 2023, citing Dunlosky & Rawson 2012].
6. **Concept page order: key terms → diagram with labels on it → short segmented explanation → recall prompt.** Pre-training (d = 0.78), spatial contiguity (0.82), segmenting (0.67), signaling (0.70), coherence (0.86) [Mayer 2023]. Then a generative/recall activity (generative activity principle, d = 0.71) [Mayer 2023].
7. **Strip extras from concept pages.** No fun-fact boxes, decorative images or long war stories in the main flow (coherence, seductive details) [Mayer 2023].
8. **"Why" cards for each concept.** Add 1–2 cards per concept that ask for an explanation ("Why does a NAT gateway sit in a public subnet?"). Prompted self-explanation: g = 0.55 overall; conceptual prompts g = 0.87; multiple-choice prompts did not show a reliable effect (g = 0.24, k = 2) [Bisra et al. 2018].
9. **Fade scaffolds as Naim improves.** Pre-training, heavy signaling and worked examples help novices most and may not help high-knowledge learners [Mayer 2023; Kalyuga 2007]. When a concept's mastery is high, hide the term list and hints and go straight to the recall prompt; self-explanation prompts themselves should fade over time [Bisra et al. 2018].
10. **Interleave only in review and mocks, and especially for look-alike choices.** "Which AWS service?" decks mix similar services (SQS vs SNS vs EventBridge; Aurora vs RDS vs DynamoDB). Interleaving g = 0.42 overall, larger when categories are similar to each other; blocking won for word lists (g = −0.39) and effects were unclear for expository text [Brunmair & Richter 2019]. New material stays blocked (matches Naim's rule).
11. **Confidence tap before reveal.** Quiz items ask "sure / unsure" first. High-confidence errors get a highlighted correction with the reasoning, and go into the next session. Errors followed by corrective feedback help learning, most for high-confidence errors [Metcalfe 2017].
12. **Small daily new-card intake.** For conceptual definitions, start with about 8–10 new cards per stack; relearning gets much faster across sessions [Dunlosky et al. 2023]. Reviews come first, new cards only after due reviews.
13. **Mastery = predicted recall at a horizon, from FSRS state** (formula in §Mastery). Concept is "solid" only after relearning on ≥ 3 separate days *and* high predicted recall. Design proposal built on the FSRS forgetting curve [FSRS wiki, The Algorithm] and the successive-relearning criterion [Dunlosky et al. 2023].
14. **Mocks on a spacing schedule, mixed domains, timed, with confidence ratings.** Optimal gap is a shrinking fraction of the time until the test (about 20–40% of a 1-week delay, 5–10% of a 1-year delay) [Cepeda et al. 2008].
15. **No-punishment streak: "minimum done = day done."** Count days where the minimum was met; missed days don't carry a debt and don't reset a visible failure counter. Gamification has small positive effects overall (cognitive g = .49, motivational .36, behavioral .25), with motivational and behavioral effects less stable [Sailer & Homner 2020]. Keep it to a quiet calendar, no points, badges or leaderboards (design choice; see §Gamification for why).

---

## 1. Retrieval practice

- **Effect.** Rowland (2014) supports a testing effect over restudy; *initial recall tests produce larger benefits than recognition tests*, consistent with effortful processing as a cause. Adesope et al. (2017) found practice tests beat restudying and all other comparison conditions, moderated by test features, participants and methods. Their per-format and feedback numbers appeared only in secondary summaries: **unverified**.
- **Format.** Prefer recall (free or cued) for cards; use multiple choice where the target exam uses it.
- **Feedback timing.** I could not open a primary source comparing immediate vs delayed feedback in this run: **unverified**. The successive-relearning studies all use feedback after each attempt (restudy the answer, try again later in the session) [Dunlosky et al. 2023], so the app gives the answer right after each attempt.
- **Covert vs written recall.** Covert recall works, but writing makes a fuller attempt more likely and makes scoring easier [Dunlosky et al. 2023].

### Successive relearning (Rawson & Dunlosky)

Definition: practise retrieval with feedback until each item is recalled correctly at least once in a session, then return to relearn it in one or more later sessions [Dunlosky, Greve, Badali, Wissman & Rawson 2023]. Rawson & Dunlosky also summarised it as an underexplored but potent technique (Current Directions in Psychological Science, 2022; abstract seen via search, full text not opened).

Classroom evidence in that guide:
- Rawson, Dunlosky & Sciartelli (2013): 3+ sessions a day or more apart; exam 84% vs 72% baseline; 24 days later >60% vs <20% of definitions recalled. Spaced restudy helped less, so retrieval is the active ingredient.
- Higham et al. (2022): time-matched vs restudy; benefit at 42 and 68 days; little transfer to new questions.
- Rawson et al. (2020): probability problems, small effect (d = .28), so weaker for problem-solving than for concepts.
- Cost falls fast: 30–40 min to first learn 8–10 lengthy definitions, ~15 min at the first relearning, under 5 min at the next.

**App implication.** Cards = concept/definition level; problem-solving (SQL, algorithms) needs worked examples and practice problems as well, not only cards.

## 2. Spacing and FSRS

- **Optimal gap.** Cepeda, Vul, Rohrer, Wixted & Pashler (Psychological Science, 2008; >1,350 learners, test delays up to 1 year): performance first rises then slowly falls as the gap grows; the optimal gap grows with the test delay but as a shrinking proportion of it (≈20–40% of a 1-week delay, ≈5–10% of a 1-year delay). Naim's 1d/1w/1m expanding schedule fits this shape; FSRS replaces fixed steps with per-card intervals.
- **FSRS model** [FSRS wiki, ABC of FSRS; The Algorithm]:
  - *Retrievability R*: probability of recall now; falls continuously with time since the last review.
  - *Stability S*: in FSRS-6, days for R to fall from 100% to 90%. FSRS-7 splits it into short- and long-term stability.
  - *Difficulty D*: how much S grows after a review.
  - FSRS-6 forgetting curve: `R(t,S) = (1 + factor · t/S)^(−w20)`, `factor = 0.9^(−1/w20) − 1`, so `R(S,S) = 0.9`.
  - Grades: Again = lapse; Hard = weaker *pass* (not a fail); Good; Easy.
  - Parameters are fitted to the user's own reviews; defaults come from data of about 10k users until optimisation. "Users should not tweak the parameters manually."
- **vs SM-2.** The wiki says FSRS needs about 20–30% fewer reviews than SM-2 for the same retention but warns the figure comes from old simulations; it also says FSRS handles late reviews (after breaks) much better. The current srs-benchmark (≈10k collections, ~350M evaluated reviews) reports FSRS-7 metrics (log loss, RMSE, AUC) but does not list SM-2, so I have no current head-to-head number. Relevant for Naim: missed days are normal, and FSRS reschedules overdue cards from their actual elapsed time.
- **ts-fsrs** [GitHub README; packages/fsrs README; package.json; API docs]:
  - Version 6.0.1, licence MIT, Node ≥ 24.0.0; defaults to FSRS-7.
  - API: `const scheduler = await DefaultScheduler()`, `scheduler.newCard({ now })`, `scheduler.preview({ card, now })` (outcomes for all four grades), `scheduler.review({ card, grade: Rating.Good, now })` → `{ card, revlog }` (does not mutate input).
  - Options: `desiredRetention`, `enableShortTerm`, `learningSteps`, `relearningSteps`, `enableFuzz`, `maximumInterval`.
  - Enums: `Rating` Manual 0, Again 1, Hard 2, Good 3, Easy 4; `State` New 0, Learning 1, Review 2, Relearning 3.
  - Retrievability: `scheduler.model.forgettingCurve(memoryState, elapsedDays)`.
  - Desired retention must be in (0, 1); the docs' example uses 0.9; no default value stated. Older `createEmptyCard` / `fsrs()` / `repeat()` names are not in the v6 README.

## 3. Dual coding / multimedia (Mayer)

From Mayer's 2023 chapter (median d from the chapter's meta-analysis of the lab's experiments):

| Principle | What it means for a concept page | Tests | d |
|---|---|---|---|
| Multimedia | words + diagram, not words alone | 13 | 1.35 |
| Coherence | cut interesting-but-irrelevant extras | 18/19 | 0.86 |
| Signaling | headings, numbered steps, arrows, sparing highlights | 26/28 | 0.70 |
| Spatial contiguity | labels on the diagram, next to the part | 9/9 | 0.82 |
| Segmenting | learner-paced chunks ("next step" button) | 7/7 | 0.67 |
| Pre-training | names + traits of key parts before the explanation | 10/10 | 0.78 |
| Generative activity | prompt a summary, drawing, self-test or explanation | 37/44 | 0.71 |

Boundary conditions: signaling, contiguity and pre-training matter most for low-knowledge learners and complex material; printed words can beat narration for technical terms or second-language material (Korean text with English terms). Most of this evidence is from short lab studies. The page order in recommendation 6 follows the table; its last step matches Naim's draw-until-I-understand habit.

## 4. Worked examples, expertise reversal, fading

- Kalyuga (2007, Educational Psychology Review) reviews the *expertise reversal effect*: methods that help novices can lose their benefit, or reverse, as learners gain knowledge, so instruction should be tailored to current expertise.
- Mayer's boundary conditions say the same for pre-training and signaling.
- Bisra et al. cite Atkinson, Renkl & Merrill (2003) on moving from worked examples to problems by fading worked-out steps with self-explanation prompts (title seen in the reference list; full paper not opened, so effect size is **unverified**).
- Bisra et al.: prompts while studying worked examples g = .36; they recommend fading prompts so self-explanation becomes self-regulated.

**App implication.** For SQL / algorithms / 정처기 calculations: full worked example → same problem with the last steps blank → full problem from blank. Fading is decided per concept from mastery (§Mastery).

## 5. Interleaving

Brunmair & Richter (Psychological Bulletin, 2019; 59 studies, 238 effect sizes): overall g = 0.42, with high heterogeneity. Larger effects when categories are *similar to each other* and items within a category are *less similar*, and for complex material. Paintings/visual material g = 0.67, maths g = 0.34; **words: blocking better (g = −0.39)**; expository texts: no clear effect.

**When it helps:** discrimination tasks, which is what SAA questions are ("Which service fits these constraints?"), and mixed review of 정처기/SQLD problem types.
**When it may hurt or not help:** first exposure to new text-based concepts; vocabulary-like lists. This supports Naim's existing rule.

## 6. Elaborative interrogation and self-explanation

- Bisra et al. (2018; 69 effect sizes, 5,917 participants): g = .55 [.45, .65]; vs a provided explanation g = .35, so *generating* beats *reading* an explanation. By type: conceptualize .87, explain .68, justify .42, metacognitive .19 (n.s.). Multiple-choice prompts .24 (n.s.). Computer science g = .76 (k = 9). Best use: revise an explanation after new information shows a gap.
- Elaborative interrogation as its own technique: no primary source opened this run, **unverified**; why-cards rest on the self-explanation evidence.

**App implication.** Why-cards are open-ended text prompts about one named concept. After the reveal, prompt: "What was missing from your explanation?" (revise step).

## 7. Gamification

- Sailer & Homner (2020, Educational Psychology Review): small positive effects on cognitive (g = .49), motivational (g = .36) and behavioral (g = .25) outcomes. The cognitive effect held in high-rigor studies; motivational and behavioral effects were less stable. Game fiction and social interaction moderated behavioral effects. The abstract says the factors behind success are still unclear. (Numbers from the abstract as quoted in search results; the Springer page was paywalled, the Semantic Scholar record was opened.)
- Hanus & Fox (2015, Computers & Education): a gamified course with leaderboards and badges showed lower intrinsic motivation, satisfaction and final-exam scores over a semester. Seen only in search summaries: **unverified**, so it does not drive a recommendation. It is listed as a reason to be careful.

**App implication.** I found no evidence on streaks, points or badges *specifically*. For one learner with no social layer, the app keeps a quiet record of effort: a calendar of minimum-met days, a weekly count, no streak-reset message, no points. This follows Naim's rule ("missed days don't carry over; minimum done = day done"). It is a design choice, not a finding that streaks harm.

## 8. Confidence and hypercorrection

- Metcalfe (2017, Annual Review of Psychology): errors followed by corrective feedback benefit learning, most when the error was made with high confidence; feedback that analyses the reasoning behind the mistake matters; making and correcting errors in low-stakes settings may prepare for high-stakes performance.
- Metcalfe et al. (2012): the confidence–accuracy mismatch raises attention and encoding.
- Whether high-confidence errors return after a delay: search summary only, **unverified**; the app re-queues them anyway.

**App implication.** Confidence tap → reveal → for confident-wrong answers, show *why the wrong answer is wrong* plus the right one, and schedule the item for the next session.

---

## Mastery formula (design proposal)

Per card *c* with FSRS state (S, D) and days since last review *t*, using `scheduler.model.forgettingCurve`:

- `R_now(c) = forgettingCurve(state, t)`
- `R_h(c)   = forgettingCurve(state, t + h)` — predicted recall *h* days from now. Use `h = min(30, days_until_exam)`.
- New / never-reviewed cards: `R_h = 0`.

Per concept *k* with cards C_k:

- `mastery(k) = mean over c in C_k of R_h(c)` (0–1, shown as %)
- `solid(k)` only if: every card in C_k has been recalled correctly on **≥ 3 separate days** (successive-relearning criterion) **and** `mastery(k) ≥ 0.80` **and** at least one why-card is in C_k.
- Status bands for the UI: *not started* (no reviews) · *learning* (any card in Learning/Relearning) · *shaky* (mastery < 0.6) · *ok* · *solid*.

R comes from FSRS's forgetting curve, so it reflects how well and how recently a card is known; the horizon stops a card reviewed an hour ago from looking mastered; the multi-day rule is the successive-relearning criterion. Thresholds (0.6, 0.8, 30 days) are starting values to tune, not findings. Mastery drives scaffold fading (§4) and mock item selection.

## Daily mix (design proposal)

1. **Blank-page recall** of yesterday's topic (Naim's habit #1), 5 min.
2. **Due reviews** (FSRS order); missed cards re-queue in the same session until correct once.
3. **New cards** only after due reviews: up to one stack (~8–10 conceptual cards) [Dunlosky et al. 2023].
4. **Minimum** = the blank-page recall plus either all due reviews or 15 minutes of reviews, whichever comes first. Meeting it marks the day done. Overdue cards are not a debt: FSRS reschedules them from actual elapsed time.

## Mock test design

- Mixed domains in exam proportions; timed; multiple choice to match SAA/정처기/SQLD formats.
- Confidence tap on each item; the review screen sorts confident-wrong first (hypercorrection).
- Spacing: per Cepeda et al., gaps should be a fraction of the remaining time. With ~4 months to SAA (Apr 2027), roughly one mock every 1–2 weeks now and weekly in the final month is consistent with that range (rule of thumb from the ridgeline, not a tested schedule).
- Every wrong item becomes (or links to) a recall card plus a why-card, entering the FSRS queue.

---

## Sources

1. Rowland, C. A. (2014). The effect of testing versus restudy on retention: a meta-analytic review of the testing effect. *Psychological Bulletin*, 140(6). Abstract via Europe PMC: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:25150680&resultType=core&format=json · DOI https://doi.org/10.1037/a0037559
2. Adesope, O. O., Trevisan, D. A., & Sundararajan, N. (2017). Rethinking the use of tests: a meta-analysis of practice testing. *Review of Educational Research*. ERIC record: https://api.ies.ed.gov/eric/?search=title%3A%22Rethinking%20the%20Use%20of%20Tests%22&format=json&fields=title,author,description,publicationdateyear,source
3. Dunlosky, J., Greve, M., Badali, S., Wissman, K. T., & Rawson, K. A. (2023). Successive relearning: an introduction and guide for educators. In *In Their Own Words* (APA Division 2). https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf (reports Rawson et al. 2013; Janes et al. 2020; Higham et al. 2022; Rawson et al. 2020; Tauber et al. 2018; Dunlosky & Rawson 2012)
4. Rawson, K. A., & Dunlosky, J. (2022). Successive relearning: an underexplored but potent technique. *Current Directions in Psychological Science*, 31(4). https://journals.sagepub.com/doi/full/10.1177/09637214221100484 (abstract via search only; page returned 403)
5. Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: a temporal ridgeline of optimal retention. *Psychological Science*, 19(11). Abstract via Europe PMC: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:19076480&resultType=core&format=json
6. Open Spaced Repetition. ABC of FSRS (wiki). https://github.com/open-spaced-repetition/awesome-fsrs/wiki/ABC-of-FSRS
7. Open Spaced Repetition. The Algorithm (wiki). https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm
8. Open Spaced Repetition. srs-benchmark. https://github.com/open-spaced-repetition/srs-benchmark
9. ts-fsrs README: https://github.com/open-spaced-repetition/ts-fsrs · packages/fsrs README: https://github.com/open-spaced-repetition/ts-fsrs/blob/main/packages/fsrs/README.md · package.json: https://raw.githubusercontent.com/open-spaced-repetition/ts-fsrs/main/packages/fsrs/package.json · API: https://open-spaced-repetition.github.io/ts-fsrs/api/ts-fsrs/middlewares/desired-retention , https://open-spaced-repetition.github.io/ts-fsrs/api/ts-fsrs/rating-grade-state
10. Mayer, R. E. (2023). Research-based principles for designing multimedia instruction. In *In Their Own Words* (APA Division 2). https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
11. Kalyuga, S. (2007). Expertise reversal effect and its implications for learner-tailored instruction. *Educational Psychology Review*. https://api.semanticscholar.org/graph/v1/paper/DOI:10.1007/s10648-007-9054-3?fields=title,abstract,year,venue,authors
12. Brunmair, M., & Richter, T. (2019). Similarity matters: a meta-analysis of interleaved learning and its moderators. *Psychological Bulletin*, 145(11). Abstract via Europe PMC: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:31556629&resultType=core&format=json
13. Bisra, K., Liu, Q., Nesbit, J. C., Salimi, F., & Winne, P. H. (2018). Inducing self-explanation: a meta-analysis. *Educational Psychology Review*, 30(3). https://www.gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf · DOI https://doi.org/10.1007/s10648-018-9434-x
14. Sailer, M., & Homner, L. (2020). The gamification of learning: a meta-analysis. *Educational Psychology Review*, 32. https://api.semanticscholar.org/graph/v1/paper/DOI:10.1007/s10648-019-09498-w?fields=title,abstract,year,venue,authors · DOI https://doi.org/10.1007/s10648-019-09498-w
15. Metcalfe, J. (2017). Learning from errors. *Annual Review of Psychology*, 68, 465–489; and Metcalfe, J., Butterfield, B., Habeck, C., & Stern, Y. (2012). *J. Cognitive Neuroscience*, 24(7). Abstracts via Europe PMC: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=(TITLE:%22learning%20from%20errors%22%20AND%20AUTH:%22Metcalfe%20J%22%20AND%20PUB_YEAR:2017)%20OR%20(TITLE:%22hypercorrection%22%20AND%20AUTH:%22Butterfield%22)&resultType=core&format=json

**Unverified, not used for recommendations:** Adesope et al. format and feedback moderators; immediate vs delayed feedback timing; elaborative interrogation as a separate technique; Hanus & Fox (2015); the return of high-confidence errors after a week; effect sizes for faded worked examples (Atkinson, Renkl & Merrill 2003).
