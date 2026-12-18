#!/usr/bin/env bash
# Render one card: render.sh <card> <out.jpg>
#   <card> is cards/<card>.html. Writes out/<card>.png (3200x1800) and the JPEG,
#   and prints check.js's report (overflow, clipping, card margins).
# Close the browser after a batch: agent-browser --session postcards close
set -euo pipefail
KIT=$(cd "$(dirname "$0")" && pwd)
export AGENT_BROWSER_ARGS=--no-sandbox
AB="agent-browser --session postcards"
$AB set viewport 1600 900 2 >/dev/null
$AB open "file://$KIT/cards/$1.html" >/dev/null
$AB wait 700 >/dev/null
$AB eval "$(cat "$KIT/check.js")"
$AB screenshot "$KIT/out/$1.png" >/dev/null
node "$KIT/tojpg.cjs" "$KIT/out/$1.png" "$2"
