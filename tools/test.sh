#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .tools
npm run typecheck
if [[ ${AC_SKIP_BLOOD:-0} != 1 ]]; then
 source tools/env.sh
 if ! command -v blood >/dev/null; then
   echo 'Run npm run setup -- --engine-only, or AC_SKIP_BLOOD=1 npm test to check the shipped Wasm only.' >&2
   exit 1
 fi
 (cd engine && blood test)
fi
for name in profile assets rig stream control sticks response slalom straight layout catches practice camera cover stamps framing race-clock racefile rivals lessons endless ghost history crowd cables clearance residents; do
 node tools/node.mjs "tests/$name.ts"
done
STORY=1 LIVE=1 LENS=1 ROSTER=${ROSTER:-} node tools/node.mjs tests/lines.ts
LIVE=1 LENS=1 ROSTER=${ROSTER:-} node tools/node.mjs tests/relays.ts
STYLE=1 LIVE=1 LENS=1 ROSTER=${ROSTER:-} node tools/node.mjs tests/relays.ts
KEYS=3 LIVE=1 LENS=1 ROSTER=${ROSTER:-} node tools/node.mjs tests/relays.ts
KEYS=3 STYLE=1 LIVE=1 LENS=1 ROSTER=${ROSTER:-} node tools/node.mjs tests/relays.ts
for device in xbox touch wide; do
 STICK="$device" STYLE=1 LIVE=1 LENS=1 ROSTER=${ROSTER:-} node tools/node.mjs tests/relays.ts
done
