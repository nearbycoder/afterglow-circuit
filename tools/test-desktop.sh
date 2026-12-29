#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
scratch="$(mktemp -d)"
trap 'rm -rf "$scratch"' EXIT
export XDG_CACHE_HOME="$scratch/cache" XDG_DATA_HOME="$scratch/data" XDG_CONFIG_HOME="$scratch/config"
test ! -e target/linux/data/game/circuit.wasm
result="$(timeout 48s target/linux/afterglow-circuit --self-test)" || { echo "$result"; exit 1; }
echo "$result"
if [[ "$result" != *"storage ready  silent"* ]]; then
    export XDG_CACHE_HOME="$scratch/muted/cache" XDG_DATA_HOME="$scratch/muted/data" XDG_CONFIG_HOME="$scratch/muted/config"
    result="$(AC_NO_AUDIO=1 timeout 48s target/linux/afterglow-circuit --self-test)" || { echo "$result"; exit 1; }
    echo "$result"
    [[ "$result" == *"storage ready  silent"* ]]
fi
