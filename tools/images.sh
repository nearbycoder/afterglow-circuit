#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
out=website/public/art
mkdir -p "$out"
for src in high-tide title; do
    magick "assets/source/art/$src.png" -quality 94 "$out/$src.webp"
done
magick assets/source/art/ac.png -trim +repage -resize 384 -quality 96 "$out/ac.webp"
magick "$out/ac.webp" -resize 96 -gravity center -background '#090912' -extent 104x104 -strip -define png:exclude-chunk=time website/public/icon.png
for size in 192 512; do
    magick assets/source/art/ac.png -trim +repage -resize "$((size * 9 / 10))x$((size * 9 / 10))" \
      -gravity center -background '#1345e2' -extent "${size}x${size}" -alpha remove -strip "website/public/icon-$size.png"
done
index=0
for sheet in crew-a crew-b crew-c radio-1-diagonal radio-2; do
    for t in 0 1 2 3; do
        x=$((t % 2 * 627 + 2))
        y=$((t / 2 * 627 + 2))
        if ((index < 12)); then name=skater-$index; else name=record-$((index-12)); fi
        magick "assets/source/art/$sheet.png" -crop "623x623+$x+$y" +repage -quality 92 "$out/$name.webp"
        ((index+=1))
    done
done
