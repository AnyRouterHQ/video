# 20K users milestone: facts ledger (read 2026-12-14 ~07:25 UTC)

Every number on screen or in post copy comes from this table. Display values never round up: they show the exact value or a shorter form below it.

## The milestone has not happened yet (read 2026-12-14)

| Count | Value | Source |
|---|---|---|
| Accounts not banned (definition used by the Nov recap, row 5) | 18,798 | D1 `SELECT count(*) n, sum(banned) b FROM users` -> 19,850 - 1,052 |
| Accounts created, banned included | 19,850 | same query |
| Clerk production users | 19,643 | Clerk list_users total_count, production instance |
| Banned | 1,052 (589 in Nov: the credit-farm wave) | same query |

Signup pace, last 7 full days: 110/day gross, 107/day net. At that pace, accounts created passes 20,000 around 2026-12-15 and accounts not banned around 2026-12-25. Guess, not a promise.

**Rule:** the 20K post ships only when the chosen count is at or above 20,000 on the day it is read. `facts.json` holds the count; the render guard refuses below the milestone. Re-read and update this table right before import.

## Usage (rollups only)

| # | Claim | Value | Source |
|---|---|---|---|
| 1 | Tokens since October | 167,548,766,150 -> "167B" | D1 `SELECT sum(tokens) FROM usage_daily` by month: Oct 54,355,984,705 + Nov 82,501,984,863 + Dec 1-14 30,690,796,582. usage_daily starts 2026-09-29 (Sep = 9.5M, excluded). Not "all time": older days were never backfilled. |
| 2 | Requests since October | 6,598,423 -> "6.5M" | same query, `sum(requests)`: 6,600,524 minus Sep 2,101 |
| 3 | Tokens, last 30 days (Nov 14 - Dec 13) | 79,974,415,081 -> "79.9B" | `usage_daily WHERE day BETWEEN '2026-11-14' AND '2026-12-13'` |
| 4 | Requests, last 30 days | 4,399,506 -> "4.3M" | same |
| 5 | Busiest day | Oct 27: 14,683,898,485 tokens ("14.6B"), 235,740 requests | `usage_daily GROUP BY day ORDER BY tokens DESC` |
| 6 | Models | "400+" | homepage "Latest of 400+ models" (`HOMEPAGE_STATS.modelsLabel`) |
| 7 | Free with Go | 34 | homepage "34 free with Go" (`FREE_TIER_MODEL_IDS.size`) |

Cross-check: usage_daily for Oct 6 - Nov 4 gives 1,340,987 requests and 65,531,301,184 tokens; the Nov recap ledger (workspace_usage_hourly) read 1,340,987 and 65,530,955,527. Same source of truth.

## Not used

- Monthly active users: 1,507 for Nov 14 - Dec 13 (workspace_usage_hourly and user_usage_daily agree), down from 5,966 in the Oct recap window after the farm accounts. Accurate, not a milestone stat.
- Revenue, credits, per-user data, upstream counts, providers, routes, app names.
