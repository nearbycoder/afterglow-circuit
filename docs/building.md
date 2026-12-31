# Build and deployment guide

Run commands in the repository root. The reference environment is x86-64 Linux, Bash, Git, Node 26.11.1 (see [the version file](../.nvmrc)) and npm. The web host also supports Node 22.15 or newer with TypeScript stripping. The project uses two lockfiles. Use both.

```sh
npm ci
npm --prefix website ci
npm run build
npm run preview
```

Visit [the site](http://127.0.0.1:4173/) or [the game](http://127.0.0.1:4173/play/). Web assets in a clone include the compiled engine and processed media. The server binds only to loopback, redirects directory routes and supports video and audio byte ranges. Change the port with `AC_PORT=4321 npm run preview`. Use a different port for a second server.

## Choose what to rebuild

| Change | Run |
| --- | --- |
| Site copy or styles | `npm run dev` for Vinext, `npm run build` for static hosting |
| Game TypeScript, routes, dialogue, print painters, shaders | `npm run bundle` |
| Engine, rig, district sources, material functions, additions | `npm run engine && npm run bundle` |
| Crew race lines or rider tuning after the engine build | `npm run tapes && npm run bundle` |
| Bloodshot geometry | `npm run assets && npm run engine && npm run bundle` |
| Printed artwork sources | `bash tools/images.sh` |
| All generated gameplay inputs, including thumbnails | `npm run rebuild` |
| Static release HTML, CSS, manifests and licenses | `npm run build` |
| Optional Vinext worker output | `npm run build:worker` |
| Native Linux host and packaged game | `npm run desktop` |

The site dev server reads game files from `website/public/game`. Rebundle and reload after a game edit. Development does not register the release service worker. Use different origins for a development server and the static release to keep service worker caches separate.

## Toolchain pin

| Component | Revision | Where it is used |
| --- | --- | --- |
| [Blood compiler distribution](https://github.com/anomalyco/blood/releases/tag/v0.0.28) | 0.0.28 | Native game library, tests and Wasm |
| [Blood package snapshot](https://github.com/anomalyco/blood/tree/f3fc22cb0beab5bef698feaf274a7d472deb61af) | `f3fc22cb0beab5bef698feaf274a7d472deb61af` | Bloodshot’s private 0.0.23 toolchain for art and film |
| [Bloodshot](https://github.com/anomalyco/bloodshot/tree/c3226e3b375bb0b9acabe508093c81f6b97066c8) | `c3226e3b375bb0b9acabe508093c81f6b97066c8` | GLB exporter and offline renderer |
| [WASI SDK](https://github.com/WebAssembly/wasi-sdk/releases/tag/wasi-sdk-33) | 33.0 | Clang 22.1.0 and wasm-ld for freestanding Wasm builds |
| [wgpu-native](https://github.com/gfx-rs/wgpu-native/releases/tag/v29.0.1.1) | 29.0.1.1 | Linux x86-64 offline renderer only |

[Setup](../tools/setup.sh) verifies the SHA-256 digests of the [Blood release](../tools/install-blood.sh) and the Clang and linker package. The full setup also checks the Bloodshot commit, its own Blood lock and the Linux wgpu archive. The SDK supplies compiler tools only. Full link-time optimization avoids the path-dependent partitioning seen with ThinLTO. The Wasm target remains `wasm32-unknown-unknown`, without WASI imports. `WASM_SDK` can point to an equivalent unpacked SDK for an offline build. A different compiler may change the binary. City and mesh streams use the same pinned `fflate` encoder on all hosts. The tested Linux release reports `blood 0.0.28 (#de7e0ab5, store vintage #b6a0044a)`. We use SDK 33 because Blood flags a loop-vectorization bug in SDK 35’s Clang 23.1.6. The reference Linux executable requires x86-64-v3. If the host lacks AVX2/BMI2, use the checked-in browser artifacts or a compatible build host.

For engine work with no film dependencies, install Bash, curl, tar, gzip, standard build tools and Clang 16 or newer, then run the following.

```sh
npm run setup -- --engine-only
source tools/env.sh
blood --version
npm run engine
npm run bundle
npm test
```

For model and film work, follow [the asset guide](assets.md) and run the full setup. A pre-provisioned toolchain can set `BLOODSHOT_HOME` and `WGPU_HOME` to absolute paths before setup. Use a dedicated Bloodshot checkout. The project stages examples in that checkout. It never needs a system-wide Blood installation.

```sh
npm run setup
npm run rebuild
npm run build
```

The incremental graph in [rebuild.mjs](../tools/rebuild.mjs) hashes source files, tools, lockfile and outputs. The first invocation rebuilds each stage. Later runs repair missing or modified artifacts and propagate changes to consumers. `npm run rebuild -- --force` refreshes the whole graph. `--skip-stills` omits the contact sheet. Marketing captures, recordings and the trailer are separately versioned media. Re-render them explicitly using [the media instructions](assets.md). Changes to tool versions outside the graph warrant a forced rebuild.

## Reproducibility

The browser release uses the same React components as Vinext. [pages.mjs](../tools/pages.mjs) prerenders the two routes, bundles hydration entry points, resolves local font files and styles, collects third-party license notices, and generates a manifest of file digests. It clears the selected output directory before building. Keep personal files outside `dist/` and `target/`.

```sh
node tools/mesh-index.mjs
npm run engine
npm run bundle
git diff --exit-code --stat
AC_BASE=/afterglow-circuit/ npm run build
cat dist/afterglow-circuit/release.json
```

`release.json` lists truncated content hashes and a revision that also covers the cache worker. Compare builds made with the same base URL, canonical origin, toolchain, Node version and inputs. The worker and its own manifest are excluded from the file list to avoid self-reference. Offline renders and lossy transcodes can vary by graphics driver and media encoder. Committed delivery images, audio and footage are the canonical media for repeatable site builds.

## Linux desktop

Install a C17 compiler, pkg-config, GTK 4, WebKitGTK 6.0 including its web process extension headers, libsoup 3, GStreamer development headers and audio decoders. On Ubuntu these include `build-essential pkg-config libwebkitgtk-6.0-dev libsoup-3.0-dev libgstreamer1.0-dev gstreamer1.0-plugins-good gstreamer1.0-libav`. Use a WebKitGTK build with WebGL enabled. With the engine toolchain installed, run the following.

```sh
npm run desktop
target/linux/afterglow-circuit
```

Keep the executable, `extensions` and `data` directories together. The process extension links the native Blood library. The package uses `prism://bay/` for local resources. It contains no engine Wasm file and opens no listening port. This host shares the game interface, renderer and media with the browser. It has a separate local save. To exercise startup, rendering, storage and movement without changing a real profile, run `bash tools/test-desktop.sh` in a graphical session, or `xvfb-run -a bash tools/test-desktop.sh` on a machine with Xvfb, xauth and Mesa.

The desktop host checks GStreamer’s `autoaudiosink` before enabling Web Audio. A missing plug-in starts a silent session. Install the GStreamer Good Plug-ins package for your system and restart to enable sound. You can check it with `gst-inspect-1.0 autoaudiosink` when the GStreamer tools are available. To deliberately launch without sound, run `AC_NO_AUDIO=1 target/linux/afterglow-circuit`. This leaves the saved mix levels alone.

The validated native target is Linux x86-64. Windows and macOS users can use the browser build. The project does not currently package native hosts for those platforms.

## Host the full game

`AC_BASE` is a URL path starting and ending with a slash. `AC_ORIGIN` is the absolute canonical site origin without a path. Use a static HTTPS host that preserves both index files, serves Wasm as `application/wasm`, supports byte ranges for media, and gives `sw.js` a short cache lifetime. Do not automatically mark packed `.bin` files as HTTP gzip. The loader detects the in-file gzip stream itself.

```sh
AC_BASE=/afterglow-circuit/ AC_ORIGIN=https://nearbycoder.github.io npm run build
AC_BASE=/afterglow-circuit/ npm run test:static
```

Upload the contents of `dist/afterglow-circuit/` to that path. For a site at the domain root, use `AC_BASE=/` and upload `dist/`. Deploy all files together. The worker activates a new release after existing tabs close. If a player opted into offline storage it copies unchanged assets and updates changed ones. It excludes trailers, saves and ghost data.

[The workflow](../.github/workflows/circuit.yml) checks branches and pull requests, then publishes the tested Pages artifact on the original repository’s main branch. Only the publish job has Pages and OIDC write permissions. For a fork, enable **Settings → Pages → GitHub Actions**, change the repository guards, `AC_BASE`, canonical origin, and source links in [the catalog](../website/lib/catalog.ts). See [GitHub’s Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
