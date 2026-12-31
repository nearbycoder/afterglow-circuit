#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/env.sh
mkdir -p website/public/game .tools
(
 sdk="${WASM_SDK:-$PWD/.tools/wasi-sdk-33}"
 if [[ ! -x "$sdk/bin/clang" || ! -x "$sdk/bin/wasm-ld" ]]; then
   echo 'Missing WebAssembly compiler tools. Run npm run setup -- --engine-only.' >&2
   exit 1
 fi
 export BLOOD_CC="$sdk/bin/clang" BLOOD_WASM_LD="$sdk/bin/wasm-ld" BLOOD_RT_NOCACHE=1
 cd engine
 blood build circuit --target wasm32-unknown-unknown --emit cdylib --release --lto full -o ../.tools/circuit.wasm
)
cp .tools/circuit.wasm website/public/game/circuit.wasm
if [[ -f tools/levels.mjs ]]; then node tools/levels.mjs; fi
node tools/audit-zones.mjs
node tools/surfaces.mjs
