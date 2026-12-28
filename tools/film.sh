#!/usr/bin/env bash
# Build the workshop insert against the exact same constructors as the game.
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/env.sh
output="$PWD/.tools"
dest="$BLOODSHOT_HOME/src/examples/flagship/axle"
mkdir -p "$dest"
for source in bloodshot/prismkit/*.blood; do
    sed -e 's/namespace bloodshot.prismkit/namespace bloodshot.axle/' \
        -e '/^impl bloodshot.Painter for Kit/,$d' "$source" > "$dest/kit_$(basename "$source")"
done
sed 's/^namespace circuit/namespace bloodshot.axle/' engine/meshes.blood > "$dest/indices.blood"
cp bloodshot/film/axle.blood "$dest/main.blood"
(
 cd "$BLOODSHOT_HOME"
 scripts/bloodshot build axle
 if [[ $# -gt 0 ]]; then
   ./target/axle "$@"
 else
   ./target/axle --size 1920x1080 --scale 1 --still "$output/bearings.png" --at f99
 fi
)
