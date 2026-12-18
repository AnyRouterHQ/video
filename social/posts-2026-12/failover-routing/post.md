---
external_ref: product-failover-routing
title: One model id, automatic failover
link: https://anyrouter.dev/docs/features/routing
alt:
  failover-routing.jpg: "Card titled One model id, several upstreams, with the AnyRouter logo. A diagram runs from Your request with one model id, to a first upstream marked fails or rate limited and skipped, then a next upstream that returns the reply, and back to Your code with the same model id."
---

## x
media: failover-routing.jpg
One model id, several upstreams. If one fails or is rate limited, {{self}} tries the next, and your code keeps the same model id.

https://anyrouter.dev/docs/features/routing

## linkedin
media: failover-routing.jpg
One model id, several upstreams.

Each model on {{self}} has a list of upstream candidates. A request goes to the highest-priority healthy one. If it fails, times out or is rate limited, AnyRouter tries the remaining candidates in order, and your code keeps the same model id. A backend that just failed is skipped for a short time.

You can also set provider preferences per request, or turn fallbacks off.

https://anyrouter.dev/docs/features/routing

## facebook
media: failover-routing.jpg
One model id, several upstreams. If one fails or is rate limited, {{self}} tries the next, and your code keeps the same model id.

https://anyrouter.dev/docs/features/routing
