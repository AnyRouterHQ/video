# Drex Max v2: facts for the post

Every number and name the post and images use, with its source. Read 2026-12-14.

Sources:
- Blog: https://www.nace.ai/blog/drex-max-v2 ("Introducing Drex Max v2: our strongest decision model", Nace.AI, Dec 11, 2026)
- Catalog: https://api.anyrouter.dev/v1/models/nace-ai/drex-max-v2
- Model page: https://anyrouter.dev/model/nace-ai/drex-max-v2 (HTTP 200)

## Model

| Fact | Value | Source |
|-|-|-|
| Name | Drex Max v2, by Nace (Nace.AI) | Blog, Catalog |
| Model id | nace-ai/drex-max-v2 | Catalog |
| What it is | Decision model. State plus typed questions in, a probability for every option out, in one forward pass, no tokens generated | Blog ("one forward pass", "no tokens generated", "It never writes text") |
| Question types | choice, yes/no, score | Blog |
| Hero example | Insurance. State: claim, policy PDF, photos. Questions: coverage (choice), fraud signal (yes/no), severity (score). Output: not covered p = 0.79, covered p = 0.14, review p = 0.07. Marked illustrative output | Blog hero figure, Insurance slide |
| List price | $0.04 per 1M input tokens; output $0 | Catalog (input_per_1m 0.04, output_per_1m 0); Blog |
| Context | 262,144 tokens | Catalog (context_length), Blog |
| Released | Dec 11, 2026 | Blog date; Catalog created 1796947200 = 2026-12-11 UTC |

## Headline stats

| Fact | Value | Source |
|-|-|-|
| Decision Index, public suite | 71.8 (v1.2: 71.1) | Blog stat strip and full results table |
| Median latency per request | 171 ms | Blog |
| Function-calling errors | 45% fewer than v1.2 | Blog |
| BFCL | 98.4 (v1.2: 97.1) | Blog |

## Benchmarks against frontier models (scale 0 to 100)

| Benchmark | Drex Max v2 | GPT-6 Sol | Claude Opus 5.5 | Lead | Source |
|-|-|-|-|-|-|
| RAGTruth (spotting hallucinations) | 85.8 | 72.5 | 69.8 | +13.3 | Blog, "Drex Max v2 against frontier models" |
| When2Call (knowing when to call a tool) | 91.8 | 78.3 | 86.7 | +5.1 | Blog |
| Game Bench, win % (multi-step planning) | 68.2 | 65.0 | 63.0 | +3.2 | Blog |
| HellaSwag (commonsense completion) | 98.2 | 93.0 | 96.0 | +2.2 | Blog |

Lead is over the better of GPT-6 Sol and Claude Opus 5.5, as the blog defines it. The blog's chart counts up on load; these are the settled values, and they match the full results table.

## Kept out of the post, on purpose

- "Requests pinned to drex-max-v1.2 keep working until Dec 18" (Blog). A dated, temporary fact about Nace's own API, not lasting.
- GPT-6 Sol $3.33 and Claude Opus 5.5 $10.17 per 1M input tokens, "about 83 times cheaper", "GPT-6 Sol takes about 2 seconds" (Blog). Other models' prices and timings.
- "Up to 8 images" (Catalog description) vs "several images, up to 1.6 MP each" (Blog). The two sources differ, so neither is used.
- Upstream and route details from the catalog. Owner rule: no upstream counts, no "via <provider>".

## Names

Nace, Nace.AI, Drex Max v2, Drex Max v1.2, GPT-6 Sol, Claude Opus 5.5, OpenAI, Anthropic, AnyRouter, RAGTruth, When2Call, Game Bench, HellaSwag, BFCL, Decision Index.

## Numbers used

71.8, 71.1, v1.2, 171 ms, $0.04, 1M, 45%, 98.4, 85.8, 72.5, 69.8, 13.3, 91.8, 78.3, 86.7, 5.1, 68.2, 65.0, 63.0, 3.2, 98.2, 93.0, 96.0, 2.2, 262,144, 0.79, 0.14, 0.07, 60, 100, GPT-6, 5.5, Dec 11, 2026.
