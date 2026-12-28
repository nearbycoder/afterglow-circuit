#!/usr/bin/env bash
set -euo pipefail
mkdir -p website/public/radio
for wav in "${1:-.tools/masters}"/*.wav; do
  base="$(basename "$wav" .wav)"
  out="website/public/radio/$base.mp3"
  if [[ "$wav" -nt "$out" ]]; then
    ffmpeg -hide_banner -loglevel error -y -i "$wav" -af "loudnorm=I=-16:TP=-1.6:LRA=10,aresample=44100" -map_metadata -1 -c:a libmp3lame -b:a 128k "$out"
  fi
done
