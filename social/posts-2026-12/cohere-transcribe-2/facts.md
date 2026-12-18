# Cohere Transcribe 2: facts for the post

Every number and name the post and card use, with its source. Read 2026-12-14.

Sources:
- Cohere: https://cohere.com/blog/transcribe-2 ("Introducing Transcribe 2", Dec 7, 2026)
- Catalog: https://api.anyrouter.dev/v1/models/cohere/transcribe-2.0 and .../cohere/transcribe-2.0-nano
- AnyRouter docs: src/content/docs/api-reference/audio-transcriptions.md in the repo
- Model page: https://anyrouter.dev/model/cohere/transcribe-2.0

| Fact | Value | Source |
|-|-|-|
| Models | cohere/transcribe-2.0 and cohere/transcribe-2.0-nano | Catalog |
| Licence | Apache 2.0, open weights | Cohere, Catalog |
| Size | Transcribe 2 is 2B parameters, Nano is 450M | Cohere snapshot table |
| English word error rate | Transcribe 2 4.39%, Nano 5.22% (7-dataset Open ASR Leaderboard average, "figures correct as of publication") | Cohere |
| Languages | 14 trained languages | Cohere snapshot table |
| Request | POST /api/v1/audio/transcriptions, multipart: file, model, language (ISO 639-1, required), response_format json or text | AnyRouter docs |
| File types and size | flac, mp3, mpeg, mpga, ogg, wav, up to 25 MB | AnyRouter docs |
| OpenAI SDKs | work with only the base URL changed | AnyRouter docs |
| Billing | your own Cohere key (byok) | Catalog, AnyRouter docs |
| Card response | {"text": "Hello, and thanks for calling."} | AnyRouter docs example |

## Changed from the old draft

- Dropped hashtags from LinkedIn (house rule) and "Bring your own Cohere key" from X and Facebook; it stays as one plain line on LinkedIn.
- Added Cohere's size, error rate and language numbers; the old draft had none. Wording is "Cohere reports", since the figures are Cohere's.
- Card shows the request with language=en because the AnyRouter docs say language is required.

## Kept out of the post, on purpose

- Word-level timestamps, automatic language detection, verbatim or clean mode: real Cohere features, but the AnyRouter docs say there is no automatic detection and no timestamps on this endpoint.
- "Most accurate open-weight model", leaderboard rank, comparisons with Whisper, ElevenLabs, Mistral, Microsoft: rankings change and name other models.
- Cohere's per-second prices through another host: route-specific.
- Dictation app names, Hugging Face and Model Vault availability.
- Transcribe 2 Nano as faster: Cohere says "rapid"; no speed number found.
