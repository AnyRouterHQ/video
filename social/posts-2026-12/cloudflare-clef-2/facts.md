# Clef 2: facts for the post

Every number and name the post and card use, with its source. Read 2026-12-14.

Sources:
- Cloudflare docs: https://developers.cloudflare.com/ai/models/@cf/cloudflare/clef-2/ and .../schema-input.json
- Catalog: https://api.anyrouter.dev/v1/models/cloudflare/clef-2
- Model page: https://anyrouter.dev/model/cloudflare/clef-2 (HTTP 200)

| Fact | Value | Source |
|-|-|-|
| What it is | Cloudflare's "most accurate multimodal decision model": a state and a schema of typed questions in, a probability for every allowed option of every question out | Cloudflare docs |
| Output | no free-form text (docs and catalog) | Cloudflare docs, Catalog |
| Question types | noul (yes/no), choice (2 to 255 options), score (2 to 10 ordered levels) | schema-input.json |
| Questions per request | 1 to 64 | schema-input.json |
| State | text, JSON, or up to 32 images (PNG, JPEG, WebP) | Cloudflare docs, schema-input.json |
| Context | 65,536 tokens | Cloudflare docs, Catalog |
| Price | $0.24 per 1M input tokens, no output charge | Cloudflare docs, Catalog (input 0.24, output 0) |
| Card example | state "Checkout has been failing for every customer" with urgent (yes/no), team (choice), severity (score) | Cloudflare docs usage example, shortened |

The card shows what comes back (P(yes), P(each option), score with P(each level)), not invented numbers.

## Changed from the old draft

- Dropped "Bring your own key" from X: not needed. The old X and Facebook text said "most accurate" without saying whose claim; now "Cloudflare calls it".
- Added question types, 64 questions and image input from Cloudflare's docs. No accuracy numbers exist in the docs, so none are claimed.
- Old facts spelled "noul" for yes/no; the docs call the type "noul" and describe it as a yes/no question. Posts say yes/no.

## Kept out of the post, on purpose

- "Built on Qwen4 with a joint schema head" (catalog description only, not in the Cloudflare docs page I read).
- Billing mode (BYOK) and upstream details from the catalog.
- Zero data retention and the image token rules (Cloudflare-hosted behaviour, not about AnyRouter).
- clef-omni for audio and video (a separate Cloudflare model).
