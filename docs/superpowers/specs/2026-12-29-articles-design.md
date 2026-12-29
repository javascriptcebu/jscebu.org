# Articles

**Status:** requested by Dorell on 2026-12-29 ("put this as an article in our website"). A lead's review of the PR approves the design.

## What and why

The site had nowhere to publish a write-up. The first one covers the "How we work with AI" session, where six people mapped seven workflows on a shared board.

## Design

- Articles are Markdown files in `apps/website/src/content/articles/`. The file name becomes the address: `/articles/<file name>/`.
- `/articles/` lists them, newest first. The main menu, footer and sitemap link to it.
- Each article has a title, description, author, date and an optional share image, checked at build time.
- Pages keep the Terminal personality: one cursor headline, `--jc-*` values only, no new brand values.
- Pictures fill the column. On phones they scroll sideways, because shrinking a board capture would make its text unreadable.
- The home page's "See how others work with AI" reason links to the first article.

## Left out

Tags, RSS, pagination and comments. One article doesn't need them.
