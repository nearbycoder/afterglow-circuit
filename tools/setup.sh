#!/usr/bin/env bash
# Fetch the exact pair used for the kit and the simulation. Engine-only skips media headers.
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/env.sh
shot=c3226e3b375bb0b9acabe508093c81f6b97066c8
compiler=f3fc22cb0beab5bef698feaf274a7d472deb61af
if [[ ! -d "$BLOODSHOT_HOME/.git" ]]; then
    git init --quiet "$BLOODSHOT_HOME"
    git -C "$BLOODSHOT_HOME" remote add origin https://github.com/anomalyco/bloodshot.git
    git -C "$BLOODSHOT_HOME" fetch --depth=1 origin "$shot"
    git -C "$BLOODSHOT_HOME" checkout --quiet --detach FETCH_HEAD
fi
[[ $(git -C "$BLOODSHOT_HOME" rev-parse HEAD) == "$shot" ]]
[[ $(cat "$BLOODSHOT_HOME/scripts/BLOOD_SHA") == "$compiler" ]]
if [[ -z "${WASM_SDK:-}" ]]; then bash tools/wasm-toolchain.sh; fi
if [[ ${1:-} == "--engine-only" ]]; then
    "$BLOODSHOT_HOME/scripts/install-toolchain.sh" --no-pkg
    blood --version
    exit
fi
if [[ $(uname -sm) == 'Linux x86_64' && ! -f "$WGPU_HOME/include/webgpu/webgpu.h" ]]; then
    mkdir -p .tools "$WGPU_HOME"
    curl -fsSL --retry 2 https://github.com/gfx-rs/wgpu-native/releases/download/v29.0.1.1/wgpu-linux-x86_64-release.zip -o .tools/wgpu.zip
    echo "95a4d90c071005a98d03eab348beaa6b07e16eb00d1dcdb9f8348f75eb97ec5a  .tools/wgpu.zip" | sha256sum --check
    unzip -q -o .tools/wgpu.zip -d "$WGPU_HOME"
fi
"$BLOODSHOT_HOME/scripts/bloodshot" setup --no-oidn
blood --version
