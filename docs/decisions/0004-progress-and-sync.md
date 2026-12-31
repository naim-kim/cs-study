# 0004 · Progress: local first, sync later with Supabase

Date: 2026-12-31 · Status: accepted (local) / planned (sync) · Research: [05-architecture](../research/05-architecture.md)

## Decision
- Progress is one versioned JSON document in IndexedDB (`idb-keyval`), with ordered migrations, JSON export/import (merge or replace) from day one.
- Merge: review logs and quiz attempts are a union by uuid; card state keeps the newer `updatedAt`; streak and stats are always derived from logs (in Korea time).
- The dashboard nudges for a backup after 7 days (Safari can delete script data after 7 days without interaction).
- **Sync (planned):** Supabase free plan, magic link and GitHub OAuth, owner-only row-level security, publishable key in the client. Free projects pause after a week of inactivity, so the app treats sync failure as normal and stays local-first. Firebase Spark is the fallback; a `SyncAdapter` interface keeps them swappable.
- Naim creates the Supabase project and types the URL and publishable key into GitHub Actions variables themself. No secret key is used anywhere in this design.
