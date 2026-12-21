# AnyRouter: 8 months, 20,000 users (2026)

The source of the 40 s recap film. X 16:9 and TikTok 9:16 cuts.

- `data/gen.mjs` writes `remotion/src/gen.ts` (facts, timeline, VO word times, models). Run it after any timeline or VO change.
- `data/aurora.py` draws the aurora textures: `uv run -q --with numpy,scipy,pillow python -I aurora.py 7 21 33 4`.
- `audio/vo.py` makes the ElevenLabs voice lines. It reads the key from `~/.config/elevenlabs/key`, never from this repo.
- `audio/score.py` synthesizes the score and sound effects from the timeline: `uv run -q --with numpy,scipy python -I score.py`, then `bash master.sh mix.wav master.wav` (-14 LUFS).
- `remotion/`: Remotion 4 project. Render: `npx remotion render src/index.ts Land|Port out.mp4`; add `--scale=2` for 4K. `node stills.mjs <Land|Port> <dir> <frames...>` makes review stills.
- `out/final/POST.md` (not tracked) holds the post copy and number sources.

`remotion/src/gen.ts` is a committed snapshot with only the public numbers the film shows. The raw ledgers it was cut from (`data/facts.json`, `data/traffic.json`, `facts.md`) are internal and stay local, so `gen.mjs` reruns only on a machine that has them. Art is CC0 (The Met Open Access); see `art/credits.json`. This folder is standalone and is not a `lib/` kind.
