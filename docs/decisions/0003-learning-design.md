# 0003 · Learning design: retrieval first, FSRS spacing, quiet streaks

Date: 2026-12-31 · Status: accepted · Research: [01-learning-science](../research/01-learning-science.md), [04-visual-design](../research/04-visual-design.md), [06-game-ux](../research/06-game-ux.md)

## Decision
- **Page order:** one-line summary → diagram → short chunks → "CS under the hood" → exam traps → recall questions with reveal (Mayer's pre-training, contiguity, segmenting, signaling, coherence principles).
- **Cards:** cued recall and cloze, one fact per card, 1–2 "why" cards per concept. Typing an answer before the reveal is offered (optional, because reviews often happen one-handed on a subway).
- **Scheduler:** FSRS via `ts-fsrs@6.0.1` (`DefaultScheduler`, FSRS-7 model), desired retention 0.90, fuzz on, max interval 365 days. Due reviews first, then up to 10 new cards a day. A card rated "다시" comes back in the same session.
- **Quizzes:** weak questions first, mixed across concepts (interleaving is for review only; new material stays blocked). Confidence tap (확실/애매) before submitting; high-confidence errors are called out in the result.
- **Mastery (design proposal, not a research finding):** concept mastery = 0.75 × mean FSRS recall probability at a horizon of min(30 days, days to exam) + 0.25 × share of its quiz questions whose latest answer was right. "Solid" = mastery ≥ 0.8 and every card recalled correctly on 3+ separate days (successive relearning).
- **Goal progress** = sum of concept mastery ÷ number of syllabus concepts for that goal. Unwritten topics count as 0, so the number is honest.
- **Mock tests:** SAA uses the official format (65 questions, 130 minutes); with fewer questions written, it uses the same time per question. Explanations shown at the end.
- **Streaks:** weekly target (default 3 study days, matching the Mon/Wed/Thu plan) instead of a daily chain. A broken streak is never shown. Day minimum = 10 cards or 5 quiz answers ("Minimum done = day done").
- No points, badges or leaderboards: gamification effects are small and motivational effects unstable (Sailer & Homner 2020).

## Later
- Self-scoring checklist (key points to tick before "알맞음").
- Fading: hide term lists and hints on concepts with high mastery.
- Spaced mock-test schedule toward the exam date.
