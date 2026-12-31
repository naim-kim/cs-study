# 0005 · Weekly "new tools and trends" page (plan only)

Date: 2026-12-31 · Status: planned, not built · Research: [03-sources](../research/03-sources.md)

## Plan
- A scheduled GitHub Action (weekly) fetches a fixed list of RSS/Atom feeds, keeps items from the last 7 days, and writes `src/content/trends/<YYYY-Www>.md` with title, link, source and a one-line Korean note.
- Feeds (all verified to return items on 2026-12-31): AWS What's New, GeekNews (redirects to its FeedBurner feed), Hacker News front page via hnrss.org, and the Korean tech blogs of Toss, Woowa Brothers and Kakao. Exact URLs are in `docs/research/03-sources.json`.
- Each item can be **promoted to a term**: run `/add-term <term>` with the item link as a starting point; the normal research, fact-check and schema rules apply.
- **Not used:** X (Twitter) and Threads. Their APIs are paid or locked, and scraping breaks their terms.
- The page shows links and our own one-line notes only; no copied article text.
