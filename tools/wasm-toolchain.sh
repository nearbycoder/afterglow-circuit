#!/usr/bin/env bash
# Blood emits LLVM IR, then uses an external compiler and WebAssembly linker.
# Pin those two tools independently of the host compiler for native builds.
set -euo pipefail
cd "$(dirname "$0")/.."
case "$(uname -sm)" in
 'Linux x86_64') host=x86_64-linux; sum=0ba8b5bfaeb2adf3f29bab5841d76cf5318ab8e1642ea195f88baba1abd47bce ;;
 'Linux aarch64') host=arm64-linux; sum=4f98ee738c7abb45c81a94d1461fc53cc569d1cd01498951c8184d841a027844 ;;
 'Darwin arm64') host=arm64-macos; sum=85c997a2665ead91673b5bb88b7d0df3fc8900df3bfa244f720d478187bbdc78 ;;
 'Darwin x86_64') host=x86_64-macos; sum=18f3f201ba9734e6a4455b0b6410690395a55e9ffa9f6f5066f66083a94b93b3 ;;
 *) echo "Supply a WASM_SDK with Clang and wasm-ld for this host." >&2; exit 1 ;;
esac
mkdir -p .tools
folder="$PWD/.tools/wasi-sdk-33"
if [[ -x "$folder/bin/clang" && -x "$folder/bin/wasm-ld" && $(cat "$folder/.pinned" 2>/dev/null || true) == "$sum" ]]; then
 exit 0
fi
scratch=$(mktemp -d "$PWD/.tools/wasm.XXXXXX")
trap 'rm -rf "$scratch"' EXIT
curl -fLsS --retry 3 "https://github.com/WebAssembly/wasi-sdk/releases/download/wasi-sdk-33/wasi-sdk-33.0-$host.tar.gz" -o "$scratch/sdk.tar.gz"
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
