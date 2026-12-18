#!/bin/bash
# render.sh <render|still> <comp> <out> <preview|final> : one render at a time, via heavy.sh.
# FACTS=<file> picks the facts file (default ../facts.json); it is copied into public/ on every run.
set -o pipefail
export CHROME=$(ls ~/.cache/hyperframes/chrome/chrome-headless-shell/*/*/chrome-headless-shell | head -1)
cd "$(dirname "$0")"
cp "${FACTS:-../facts.json}" public/facts.json
case $1 in
  render) fmt=(--codec h264 --crf ${CRF:-16} --pixel-format yuv420p --concurrency ${CONC:-1} --muted --image-format jpeg) ;;
  still) fmt=(--image-format png) ;;
  *) echo "render.sh: first arg is render or still" >&2; exit 2 ;;
esac
NODE_OPTIONS=--max-old-space-size=2048 /home/duyet/project/anyrouter-dev/anyrouter/scripts/heavy.sh heavy -- npx remotion "$1" src/index.ts "$2" "$3" --props "{\"mode\":\"$4\"}" --browser-executable "$CHROME" "${fmt[@]}" --log=warn 2>&1 | { grep -v -E 'heavy.sh|close-done|^\s+at |mainPath|not inside|^\s*\^|^$|Node.js' || true; }
