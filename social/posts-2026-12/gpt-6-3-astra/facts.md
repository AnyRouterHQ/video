# GPT-6.3 Astra: facts for the post

Every number and name the post and card use, with its source. Read 2026-12-14.

Sources:
- OpenAI: https://openai.com/index/introducing-gpt-6-3-astra/ (read 2026-12-14)
- Catalog: https://api.anyrouter.dev/v1/models/openai/gpt-6.3-astra (read 2026-12-14)
- Model page: https://anyrouter.dev/model/openai/gpt-6.3-astra (HTTP 200)

| Fact | Value | Source |
|-|-|-|
| What it is | OpenAI's new flagship for coding, visual design and professional work | OpenAI page |
| Terminal-Bench 4.1 | 67.3% | OpenAI benchmark table |
| Vals Index v2.3 | 71.7% | OpenAI benchmark table |
| Context | 1,050,000 tokens | Catalog context_length |
| Input | text and image, output text | Catalog architecture |
| List price | $8 input, $0.40 cached input, $40 output per 1M tokens, unchanged from GPT-6.2 Astra | OpenAI page, "Pricing and availability" |

## Changed from the old draft

- Dropped "Bring your own OpenAI key": the catalog now bills this model in credits.
- Price is OpenAI's list price. The catalog shows $4 / $0.20 / $20 because of a temporary 50% offer; that is a route promo and stays out.
- Dropped "#1 in Code Arena WebDev, 1829 points, 57 more than GPT-6.2 Astra". I could not confirm it (arena.ai pages load client side and showed nothing to read), and a leaderboard rank is not a lasting fact. The owner can re-add it if he checks Arena.
- Added OpenAI's own benchmark figures with "OpenAI reports". Old "Same price as GPT-6.2 Astra" kept in LinkedIn only.

## Kept out of the post, on purpose

- Catalog long-context tier ($16 input, $60 output above 272,000 input tokens). It comes from the catalog, not the OpenAI page I read, so I did not state or contradict it. Flag if the $8 / $40 line should say "up to 272K".
- Comparisons with Claude Opus 5.5, Claude Fable 5.2 and Gemini 4 Neon, and cost per task (OpenAI table). Other models' figures.
- Audio and video understanding (rolling out in ChatGPT, Codex and the Responses API; the catalog lists text and image input only).
- Upstream and route details from the catalog.
