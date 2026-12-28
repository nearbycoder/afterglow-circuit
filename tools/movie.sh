#!/usr/bin/env bash
# The workshop and the real-time shots can be rendered independently.
set -euo pipefail
cd "$(dirname "$0")/.."
case "${1:-all}" in
    workshop|all)
        BLOODSHOT_SPP=56 bash tools/film.sh --size 1600x900 --scale 1 --stills "$PWD/.tools/workshop" --at "$(seq -s, -f 'f%.0f' 0 119)"
        if [[ ${1:-} == workshop ]]; then exit; fi ;;
esac
if [[ ${1:-all} != mix && ${1:-all} != webm ]]; then
    node tools/reel.mjs
    if [[ ${1:-} == shoot ]]; then exit; fi
fi
test -e .tools/workshop/f119.png
test -e .tools/reel/f1919.jpg
mkdir -p .tools/mix website/public/film
# Match the full-range sRGB captures before the cut to limited-range BT.709.
if [[ ${1:-all} != webm ]]; then
ffmpeg -v error -y -framerate 60 -i .tools/workshop/f%d.png -framerate 60 -i .tools/reel/f%d.jpg \
  -i website/public/radio/sunskip.mp3 \
  -filter_complex '[0:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1[a];[1:v]scale=out_color_matrix=bt709:in_range=pc:out_range=tv,format=yuv420p,setsar=1[b];[a][b]concat=n=2:v=1:a=0,fade=out:st=33.7:d=0.3[v];[2:a]afade=in:d=0.08,afade=out:st=32.4:d=1.59,atrim=0:34[song]' \
  -map '[v]' -map '[song]' -t 34 -r 60 -c:v libx264 -preset medium -threads 12 -crf 19 \
  -maxrate 8500k -bufsize 14000k -profile:v high -c:a aac -b:a 160k \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart .tools/mix/ride.mp4
fi
ffmpeg -v error -y -i .tools/mix/ride.mp4 -vf 'fps=30,scale=1280:720' \
  -c:v libvpx-vp9 -row-mt 1 -threads 10 -tile-columns 3 -b:v 5000k -crf 30 -deadline good -cpu-used 3 \
  -c:a libopus -b:a 128k .tools/mix/ride.webm
cp .tools/mix/ride.{mp4,webm} website/public/film/
