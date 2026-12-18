---
external_ref: model-nace-drex-max-v2
title: Drex Max v2 is on AnyRouter
link: https://anyrouter.dev/model/nace-ai/drex-max-v2
model: nace-ai/drex-max-v2
alt:
  hero.png: "Drex Max v2 on AnyRouter, with the Nace.AI and AnyRouter logos. Stats read 71.8 on the Decision Index public suite and $0.04 per 1M input tokens. A diagram shows an insurance claim (claim, policy PDF, photos) and three typed questions (coverage: choice, fraud signal: yes/no, severity: score) flowing into the Drex Max v2 node, which returns not covered p = 0.79, covered p = 0.14 and review p = 0.07 in one forward pass, marked as illustrative output."
---

## x
media: hero.png
Drex Max v2 is on {{self}}.

Nace's decision model returns a probability for every option in one forward pass, with no tokens generated. $0.04 per 1M input tokens, 171 ms median latency.

https://anyrouter.dev/model/nace-ai/drex-max-v2


## linkedin
media: hero.png
Drex Max v2 is on {{self}}.

It is Nace's strongest decision model. You send a state, such as a claim, a policy PDF and photos, plus typed questions: a choice, a yes/no, a score. It returns a probability for every option in one forward pass and generates no tokens, so it cannot answer outside your list.

- 71.8 on the Decision Index public suite, up from 71.1 on v1.2
- 171 ms median latency per request
- 45% fewer function-calling errors than v1.2, with 98.4 on BFCL
- Ahead of GPT-6 Sol and Claude Opus 5.5 on RAGTruth, When2Call, Game Bench and HellaSwag
- $0.04 per 1M input tokens, 262,144-token context

Benchmarks: Nace.AI.

https://anyrouter.dev/model/nace-ai/drex-max-v2

## facebook
media: hero.png
Drex Max v2 is on {{self}}. It is Nace's decision model: state and typed questions in, a probability for every option out, in one forward pass with no tokens generated.

Nace reports 71.8 on the Decision Index public suite and 171 ms median latency. It costs $0.04 per 1M input tokens.

https://anyrouter.dev/model/nace-ai/drex-max-v2
