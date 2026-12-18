#!/bin/bash
# strip.sh <video.mp4> <out.png> : one row, the middle frame of each of the five beats (beat starts every 3 s).
set -euo pipefail
F=/usr/lib/jellyfin-ffmpeg/ffmpeg; T=$(mktemp -d /tmp/strip.XXXXXX); i=0
for t in 1.5 4.5 7.5 10.5 13.5; do $F -hide_banner -loglevel error -ss $t -i "$1" -frames:v 1 $T/f$i.png; i=$((i+1)); done
python3 "$(dirname "$0")/sheet.py" "$2" 5 432 $T/f*.png; rm -rf $T
