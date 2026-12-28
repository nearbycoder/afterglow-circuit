#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/env.sh
mkdir -p website/public/game .tools
(
 cd engine
 blood build circuit --target wasm32-unknown-unknown --emit cdylib --release -o ../.tools/circuit.wasm
)
cp .tools/circuit.wasm website/public/game/circuit.wasm
if [[ -f tools/levels.mjs ]]; then node tools/levels.mjs; fi
node tools/audit-zones.mjs
node tools/surfaces.mjs
