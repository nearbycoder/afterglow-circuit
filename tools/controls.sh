#!/usr/bin/env bash
# Film the real input paths, including the HUD, one 60 Hz step per frame.
set -euo pipefail
cd "$(dirname "$0")/.."
case "${1:-all}" in
 all|shoot) node tools/controls.mjs
   if [[ ${1:-} == shoot ]]; then exit; fi ;;
 mix) ;;
 *) echo "Use tools/controls.sh [shoot|mix]" >&2; exit 1 ;;
esac
src=.tools/control-cuts
dest=.tools/mix
mkdir -p "$dest" website/public/film
for frame in keys-479 pad-449 touch-523; do test -e "$src/$frame.jpg"; done
ffmpeg -v error -y -framerate 60 -i "$src/keys-%d.jpg" -framerate 60 -i "$src/pad-%d.jpg" -framerate 60 -i "$src/touch-%d.jpg" \
 -i website/public/radio/sunskip.mp3 -i website/public/radio/pixelpunch.mp3 -i website/public/radio/chainwake.mp3 \
 -filter_complex '[0:v]trim=end_frame=480[v0];[1:v]trim=end_frame=450[v1];[2:v]trim=end_frame=524[v2];
 [v0][v1][v2]concat=n=3:v=1:a=0,scale=1280:720:flags=lanczos:in_range=pc:out_range=tv:out_color_matrix=bt709,setsar=1,format=yuv420p,fade=t=out:st=23.96:d=0.273[v];
 [3:a]atrim=duration=8.1,asetpts=PTS-STARTPTS,afade=t=in:d=0.08[a];
 [4:a]atrim=duration=7.7,asetpts=PTS-STARTPTS[b];
 [5:a]atrim=duration=8.834,asetpts=PTS-STARTPTS[c];
 [a][b]acrossfade=d=0.2:c1=qsin:c2=qsin[d];
 [d][c]acrossfade=d=0.2:c1=qsin:c2=qsin,afade=t=out:st=23.65:d=0.58[m]' \
 -map '[v]' -map '[m]' -r 60 -t 24.233333 -c:v libx264 -preset slow -threads 10 -crf 21 \
 -maxrate 6700k -bufsize 10800k -profile:v high -g 120 -force_key_frames 0,8,15.5 \
 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movie_timescale 1000 -movflags +faststart \
 -metadata title="Afterglow Circuit • Three ways to skate" -c:a aac -b:a 160k "$dest/controls.mp4"
ffmpeg -v error -y -i "$dest/controls.mp4" -vf fps=30 -force_key_frames 0,8,15.5 -g 60 \
 -c:v libvpx-vp9 -row-mt 1 -threads 10 -tile-columns 3 -b:v 3800k -crf 30 -deadline good -cpu-used 3 \
 -c:a libopus -b:a 128k "$dest/controls.webm"
cp "$dest"/controls.{mp4,webm} website/public/film/
