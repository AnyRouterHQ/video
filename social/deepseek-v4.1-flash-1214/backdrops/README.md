# Backdrops

Five soft painted landscapes for the post card kit. Each is reused across posts. No text, logos or people.

| File | Scene | Source | Licence |
|-|-|-|-|
| meadow.jpg | Spring meadow, cumulus clouds, cosmos, a dirt path | Generated 2026-12-14 with FLUX.1 [schnell] (black-forest-labs/flux-schnell on Replicate, through treg, $0.003) | FLUX.1 [schnell] is Apache 2.0; outputs may be used commercially |
| coast.jpg | Grassy headland above a turquoise sea and a sand cove | Same model and date | Same |
| dusk.jpg | Rolling hills at dusk, peach and rose sky | Same model and date | Same |
| lake.jpg | Still alpine lake, pine shores, soft clouds | Same model and date | Same |
| fields.jpg | Golden wheat and green fields, one tree, poppies | Same model and date | Same |

The model returns 1344x768. `upscale.cjs` scales each to 3200x1800 (Lanczos) so it fills the 2x canvas. The card covers the middle, so only the soft edges show.

Why not 2K: Nano Banana 2.1 at 2K ($0.0504 each on treg) was the first choice, but the treg team balance was $0.033 on 2026-12-14. To redo them at 2K, top up treg and run each prompt below on `replicate.image-gen.nano-banana-2-1` with `resolution: 2K, aspect_ratio: 16:9`, then save over the files (keep the names).

Raw outputs: `candidates/<scene>-flux.png`.

## Prompts

Every prompt ends with this style line:

> Soft painterly landscape illustration in a gentle, lightly impressionist style with visible soft brush texture, warm natural light, pastel and muted natural colours, calm and airy mood, wide 16:9 composition, sky in the upper half with soft fluffy clouds. Absolutely no text, no letters, no logos, no signs, no people, no animals in the foreground, no buildings.

- meadow: A wide spring meadow under a bright blue sky with large soft cumulus clouds, pink cosmos and white daisies in the foreground grass, a faint dirt path, gentle green hills and a line of trees far away.
- coast: A grassy coastal headland above a calm turquoise sea, pale sand cove, soft sea mist on the horizon, light blue sky with drifting white clouds, beach grass and small wildflowers in the foreground.
- dusk: Rolling green and golden hills at dusk, a soft peach, lavender and rose sky with long wispy clouds, warm low sun glow near the horizon, layered hills fading into haze, tall grass in the foreground.
- lake: A still alpine lake reflecting soft clouds, pine-covered shores, distant pale blue mountains, a clear morning sky with soft white clouds, reeds and wildflowers at the near shore.
- fields: Golden wheat and green patchwork fields in late summer, a single soft tree line, a light blue sky with big gentle clouds, warm afternoon light, poppies and grasses in the foreground.
