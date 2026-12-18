# Failover routing: facts for the post

Read 2026-12-14. Source: https://anyrouter.dev/docs/features/routing ("Smart Routing", HTTP 200).

| Fact | Value | Source |
|-|-|-|
| Several upstreams per id | "Each model id has a list of upstream candidates" | Routing doc, "How a model maps to an upstream" |
| Highest priority first | "dispatches to the highest-priority candidate" | same |
| Failover | "On a retryable error it tries the remaining candidates in order, unless fallbacks are disabled" | same |
| Failure kinds | 5xx, timeout, exhausted rate-limit budget mark a backend unhealthy "for a short window" | same |
| Skips unhealthy | "skips unhealthy backends and fails over automatically" | same |
| Preferences, fallbacks off | provider preferences per request; allow_fallbacks: false | same |
| Same model id | The request keeps the model id; the doc says the response model field names the model that answered for aliases only. The post claims only that your code keeps the same model id | Routing doc. Judgment: the request id is not changed by the caller |

## Kept out of the post, on purpose

- Any upstream count or provider name (owner rule). The doc's examples name providers; not used.
- X-AnyRouter-Provider pinning, hedged parallel upstreams, anyrouter/latest "12 hops". Different features, not needed.
- The old draft's ?ref=x link tail.
