#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/env.sh
root="$PWD"
dest="$BLOODSHOT_HOME/src/examples/flagship/prismkit"
mkdir -p "$dest" assets/generated
# The upstream tree has no prismkit. Drop deleted sources from our staging folder.
rm -f "$dest"/*.blood
cp bloodshot/prismkit/*.blood "$dest/"
(
 cd "$BLOODSHOT_HOME"
 scripts/bloodshot build prismkit
 ./target/prismkit --export-glb "$root/assets/generated/prismkit.glb" --at f0
)
node tools/mesh-index.mjs
