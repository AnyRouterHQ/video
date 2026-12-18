#!/bin/bash
# batch.sh <preview|final> [label] : video (render, mux music, contact sheet, beat strip) and both stills.
# A final render throws below the milestone (src/facts.ts); previews carry the PREVIEW mark.
# FACTS=<file> renders from another facts file (default facts.json).
set -euo pipefail
cd "$(dirname "$0")"
mode=${1:?preview or final}; lab=${2:+-$2}
case $mode in preview|final) ;; *) echo "mode must be preview or final" >&2; exit 2 ;; esac
export FACTS=$(realpath "${FACTS:-facts.json}")
mem() { local g; g=$(awk '/MemAvailable/{print int($2/1048576)}' /proc/meminfo); [ "$g" -ge 4 ] || { echo "MemAvailable ${g} GB < 4 GB: not rendering" >&2; exit 3; }; }
out=out/$mode; work=out/.work; mkdir -p $work
[ -f audio/music/milestone.wav ] || python3 audio/music.py milestone 15
[ audio/music/milestone.m.wav -nt audio/music/milestone.wav ] || audio/master.sh audio/music/milestone.wav audio/music/milestone.m.wav -16 >/dev/null
v=milestone-9x16$lab
mem; remotion/render.sh render milestone-9x16 ../$work/$v.silent.mp4 $mode > $work/$v.log
mkdir -p $out/silent
./finish.sh $work/$v.silent.mp4 audio/music/milestone.m.wav $out/$v.mp4 > $out/$v.loud.txt
mv $work/$v.silent.mp4 $out/silent/
./contact.sh $out/$v.mp4 $out/$v.contact.png 15 5 384 >/dev/null
./strip.sh $out/$v.mp4 $out/$v.beats.png
for s in 16x9 4x5; do
  mem; remotion/render.sh still still-$s ../$out/milestone-$s$lab.png $mode >> $work/$v.log
  python3 -c "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=90)" $out/milestone-$s$lab.png $out/milestone-$s$lab.jpg
done
echo "$out/$v.mp4 $(du -h $out/$v.mp4 | cut -f1) $(cat $out/$v.loud.txt)" >> out/summary.txt
tail -1 out/summary.txt
