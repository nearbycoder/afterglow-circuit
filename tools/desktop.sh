#!/usr/bin/env bash
# Native Linux runtime. The C entry points are WebKitGTK glue only.
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/env.sh
out=target/linux
mkdir -p "$out/extensions" .tools
pkg-config --exists gstreamer-1.0 webkitgtk-6.0 webkitgtk-web-process-extension-6.0
if [[ ${1:-} != --relink ]]; then
 (
  cd engine
  blood build circuit --emit staticlib --release --emit-header ../.tools/circuit.h -o ../.tools/libcircuit.a
 )
 node tools/bundle.mjs
 AC_BASE=/ AC_TARGET=desktop node tools/pages.mjs
 rm "$out/data/game/circuit.wasm" "$out/data/sw.js" "$out/data/release.json"
fi
cc=${CC:-cc}
"$cc" -std=c17 -Wall -Wextra -O2 -fPIC -shared desktop/bridge.c -I.tools -Wl,-z,defs \
 .tools/libcircuit.a $(pkg-config --cflags --libs webkitgtk-web-process-extension-6.0) \
 -lpthread -lm -ldl -o "$out/extensions/libprism.so"
"$cc" -std=c17 -Wall -Wextra -O2 desktop/prism.c $(pkg-config --cflags --libs webkitgtk-6.0 libsoup-3.0 gstreamer-1.0) \
 -o "$out/afterglow-circuit"
echo "$out/afterglow-circuit"
