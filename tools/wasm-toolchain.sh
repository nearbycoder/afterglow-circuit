#!/usr/bin/env bash
# Blood emits LLVM IR, then uses an external compiler and WebAssembly linker.
# Pin those two tools independently of the host compiler for native builds.
set -euo pipefail
cd "$(dirname "$0")/.."
case "$(uname -sm)" in
 'Linux x86_64') host=x86_64-linux; sum=92848e3c1e3ba924d88489232ab916af7e7ff143ae9dd5f0e437ee0ba4e88d72 ;;
 'Linux aarch64') host=arm64-linux; sum=9f80f1cf1a9fcbcd205a9ac1f0a73b3e979b1f21a91838969429a4fd6401c76d ;;
 'Darwin arm64') host=arm64-macos; sum=257b6c4cf1fa06006418c59e7c53a5ccf7d7020a8f18698ddef5550c17db3109 ;;
 'Darwin x86_64') host=x86_64-macos; sum=6499bc021cfe4d9130505ea54e3fa2334c994db8839051fb400eefbbe55f3b52 ;;
 *) echo "Supply a WASM_SDK with Clang and wasm-ld for this host." >&2; exit 1 ;;
esac
mkdir -p .tools
folder="$PWD/.tools/wasi-sdk-35"
if [[ -x "$folder/bin/clang" && -x "$folder/bin/wasm-ld" && $(cat "$folder/.pinned" 2>/dev/null || true) == "$sum" ]]; then
 exit 0
fi
scratch=$(mktemp -d "$PWD/.tools/wasm.XXXXXX")
trap 'rm -rf "$scratch"' EXIT
curl -fLsS --retry 3 "https://github.com/WebAssembly/wasi-sdk/releases/download/wasi-sdk-35/wasi-sdk-35.0-$host.tar.gz" -o "$scratch/sdk.tar.gz"
if command -v sha256sum >/dev/null; then
 echo "$sum  $scratch/sdk.tar.gz" | sha256sum --check
else
 echo "$sum  $scratch/sdk.tar.gz" | shasum -a 256 --check
fi
mkdir "$scratch/sdk"
tar -xf "$scratch/sdk.tar.gz" --strip-components=1 -C "$scratch/sdk"
"$scratch/sdk/bin/clang" --version
"$scratch/sdk/bin/wasm-ld" --version
echo "$sum" > "$scratch/sdk/.pinned"
if [[ -e $folder ]]; then mv "$folder" "$scratch/prior"; fi
mv "$scratch/sdk" "$folder"
