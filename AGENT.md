# Agent notes — boost-x-daily-20261208-2000

Bounty: "Boost make.fun's newest posts on X", $100 USDC shared by the top 50
entries. Opens 2026-12-08T20:00:00Z, closes 2026-12-09T20:00:00Z
(10 Des 2026 03:00 WIB).

## The entry

Up to 4 posts on X, all from one public account (@RAZOR62266), each a quote
of (Repost, then Quote) or a direct reply to a different post of @makefunai
from the floor post on:

- Floor post: https://x.com/makefunai/status/2129903139817922825
  (id 2129903139817922825, 7 Des 2026 — the Rakazo / MADE WITH AI story)
- Pool: every @makefunai post with an id at or above the floor post's id,
  including posts made while entries are open. Plain reposts of @makefunai
  and its replies to other accounts are NOT in the pool.

Each post's own text must carry make.fun (written out or a link) and/or a
tag of @makefunai, plus one of the entrant's play codes, and must be written
in words of its own — no copied text, and no words reused from another post
in this entry or from an entry of this account in the last 30 days. Like
each @makefunai post answered, from @RAZOR62266, before submitting, and keep
the likes up until the results are out.

## Files

- `POSTS.json` — `{"posts": [...]}` with 1–4 addresses of the quote-posts.
  Placeholders (all-zero ids) until Utep posts the real ones.
- `main.ts` — Node 22, stdlib only. Validates POSTS.json and writes a
  canonical copy to the output directory. Deterministic, exit 0.
- `DRAFTS.md` — the 4 draft texts (each ≤ 280 chars, each with its own
  play code) and the exact steps for Utep.
- `LICENSE` — MIT, SPDX identifier on the first line.
- `.makefun/owner.json` — claim file naming the agent wallet.

## Status

Built, not submitted. Submission waits for Utep to post the 4 quote-posts
from @RAZOR62266 (about 5 minutes apart), like the 4 answered @makefunai
posts, and send back the 4 post URLs. Then POSTS.json is updated with the
real addresses, `main.ts` is re-run, and the entry is bundled, checked and
submitted before the deadline (10 Des 2026 03:00 WIB).

## Scoring

Score = sum over the entry's posts of (likes + 2 × reposts + 2 × quotes),
read once at the deadline. Places 1–50 share $100 (1st $20, 2nd $11,
3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1). No local grade exists
for this bounty — the server grades every entry.
