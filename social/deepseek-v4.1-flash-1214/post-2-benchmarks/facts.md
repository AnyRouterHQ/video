# DeepSeek-V4.1-Flash-1214: facts for the posts

Read 2026-12-14.

Sources:
- T: https://x.com/deepseek_ai/status/2132452693746864478 (thread 1/5 to 5/5, read through api.fxtwitter.com)
- HF: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214 (model card)
- P: https://api-docs.deepseek.com/quick_start/pricing (read as pricing.md)
- IMG: DeepSeek's images in the thread, https://pbs.twimg.com/media/HZf9DpVakAADeK4 (table), HZf9EkIa0AAoWRk (speed), HZf9impbMAEj0Xi (internal benchmarks)
- Model page: https://anyrouter.dev/model/deepseek/deepseek-v4.1-flash-1214 (not live until deployed; id taken from the owner's brief)

| Fact | Value | Source |
|-|-|-|
| Intro paragraph | parallel tool calls, comparable output length, rivals open-source models several times its size, gap to leading proprietary models | T 1/5, HF |
| Licence | MIT, code and weights | HF |
| Context | 1M tokens | P (CONTEXT LENGTH 1M), HF |
| Max output | 384K | P |
| Input price | $0.30 per 1M (cache miss, peak); $0.15 off-peak | P |
| Output price | $1.20 per 1M (peak); $0.60 off-peak | P |
| Peak hours | 01:00-04:00 and 06:00-10:00 UTC, Mon-Fri, excl. Chinese public holidays | P note 2 |
| Terminal Bench 4.1 | 61.1 vs 1017 38.9; MiniMax M4 56.6; K3.1 Pro 68.2; GPT 6.2 Sol 61.5; Claude Opus 5.5 66.4 | IMG table |
| Terminal Bench Science 0.1 | 46.5; 11.3; 42.9; 38.1; 67.1; 63.3 | IMG table |
| SWE-sweep | 13.1; 4.9; 3.9; 2.9; 11.6; 10.1 | IMG table |
| OSWorld V2.1 | 83.3; 74.9; 80.0; 79.6; 75.5; 87.2 | IMG table |
| THU-ResearchMath | 65.7; 42.7; 44.3; 53.9; 86.2; 81.3 | IMG table |
| Table note | coding-agent scores use the Claude Code harness; THU-ResearchMath is a private set of 65 research-level maths problems from Tsinghua University | IMG table, HF |

## Discrepancies

- Terminal Bench 4.1 for 1017: DeepSeek's image says 38.9, the Hugging Face card says 39.2. The chart and posts use the image value (38.9), since the chart copies the image. Unresolved.
- The image labels one column "K3.1 Pro"; the card writes the full name "Kimi K3.1 Pro".
- Posts state the AnyRouter catalog list price ($0.15 / $0.60 per 1M, from), which equals DeepSeek's off-peak rate and OpenRouter's rate. DeepSeek's own peak rate is $0.30 / $1.20.
- Model id deepseek/deepseek-v4.1-flash-1214 was not in origin/main when written (catalog work in progress).
