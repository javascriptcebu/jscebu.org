# Homepage story: design

**Status:** Direction approved by Dorell James on 2026-12-26 (chose version A of three, then asked for it to be built into the site). The pull request is the review of the build.

## What changes

`/` tells the community's story and answers "what's in it for me?" for people joining now that AI has changed things. It replaces the v1 home page sections.

| Section | Purpose |
|---|---|
| `#hero` | "You've got AI. Come find your people" over a real workshop photo |
| `#why` | What people came for in 2019, and what they come for today |
| Reasons | Four reasons to join, each with a photo and something we have done |
| `#story` | How the meetups changed from 2018 to 2026, including the quiet 2026, and what comes next |
| `#built` | Hacktoberfest Cebu winners |
| `#join` | Where to start for students, developers, QA, design and product people, and speakers |

`#events` stays on the page because `/events` redirects to it. The Cebby feature moves off the home page and stays on `/projects/`.

## Hacktoberfest winners

Winners live in `src/content/hacktoberfest.json`, one entry per year. The newest year shows large and earlier years show small below it, so adding 2026 is one new entry plus photos in `src/assets/hacktoberfest/`. The 2026 winners are not in this change because the list and photos have not been supplied.

## Open question for leads

The brand's MUST checklist says a piece uses one personality, not a mix. This page keeps Terminal type throughout but adds full-width yellow and paper sections. Dorell approved that look for the home page. Whether the rule should allow it on long pages is a separate, versioned brand change.

## Sources

- Event names, dates and venues come from the public listings on getcebby.com.
- Community photos come from the public reactcebu/react-cebu repository. The 2025 winner photos come from cebutechcommunities/hacktoberfest26. The "How We Work With AI" graphic comes from the event's public listing.
- The in-service school sessions and the quiet 2026 come from Dorell.
