# Post card kit (Dec 2026)

The Drex Max v2 look (serif headline, white rounded card, mono labels) on a soft painted backdrop. One HTML file per card, one shared stylesheet.

- `style.css`: canvas 1600x900, backdrop classes (`.bg.meadow`, `coast`, `dusk`, `lake`, `fields`), the card (inset 76/66 px, so backdrop shows on every side), and the key-visual blocks: `.stats`, `.term`, `.split` + `.notes`, `.rows`, `.flow`.
- `cards/<slug>.html`: one card per post.
- `render.sh <slug> <out.jpg>`: renders at 2x (3200x1800) with agent-browser, prints a layout check (elements outside the card, clipped text, card margins), and writes a JPEG (q88).
- `backdrops/`: the five landscapes and their sources (README there).
- `logos/`: provider marks copied from `packages/config/assets/logos/providers`, and the AnyRouter mark.

```
grep MemAvailable /proc/meminfo     # keep >= 4 GB
_kit/render.sh gpt-6-3-astra ../gpt-6-3-astra/gpt-6-3-astra.jpg
agent-browser --session postcards close
```
