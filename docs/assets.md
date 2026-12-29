# Asset and film production

The [Prism kit](../bloodshot/prismkit/main.blood) is a Bloodshot scene. Its constructors are the editable source for 126 modular meshes. The [GLB](../assets/generated/prismkit.glb) is the full-detail authoring export. Open it in a glTF viewer to see the parts laid out on a turntable. The game assembles these pieces into characters, skates, clothing, architecture, trees, machinery and skating surfaces.

![The Bloodshot part catalog](../assets/generated/parts.webp)

## Prepare a build machine

Use the [exact versions](building.md#toolchain-pin). On x86-64 Linux install a Vulkan driver or working Mesa software Vulkan, current Clang with C23 embed support, glslc, FFmpeg 8 or later with development headers and zscale, ImageMagick 7 and the system text and display libraries. The [pinned Bloodshot Linux setup guide](https://github.com/anomalyco/bloodshot/blob/c3226e3b375bb0b9acabe508093c81f6b97066c8/docs/setup.md#linux-headless) lists the compiler, library and font requirements. Include Git, curl, unzip and both dependency trees described in [building.md](building.md).

```sh
npm run setup
npm run assets
npm run engine
npm run catalog
npm run bundle
```

The full installer checks the Bloodshot commit, fetches its pinned Blood release and package set, and checks the wgpu-native archive on Linux. The pipeline runs without the external Open Image Denoise package. It stages its own examples in `$BLOODSHOT_HOME/src/examples/flagship`. The upstream trees remain build inputs outside the distributed game.

## From source to a game mesh

1. Add a constructor under [bloodshot/prismkit](../bloodshot/prismkit). Use a single part for a continuous surface, separate pieces for independent tint, animation or accessories. Use real normals and UV coordinates. The turntable expects +Y up.
2. Append a uniquely named `part(mut g, mut k, "name", …)` call to the builder in [main.blood](../bloodshot/prismkit/main.blood). Keep the order of existing parts. Each ID is an index into the packed bank. A part must have fewer than 65,536 vertices. The current queue has 192 mesh slots.
3. `npm run assets` builds the scene and uses Bloodshot’s `--export-glb` at frame zero. [mesh-index.mjs](../tools/mesh-index.mjs) checks glTF 2.0, node count, accessor layout, bounds, finite values and indices, then emits [mesh constants](../engine/meshes.blood) and [metadata](../assets/generated/meshes.json).
4. [mesh-pack.mjs](../tools/mesh-pack.mjs) uses meshoptimizer for eligible second-detail index sets and preserves the shared vertex bank. Attribute and index planes are quantized, delta-coded where appropriate and compressed. The browser reads `website/public/game/prismkit.bin`. The current bank contains 227,756 full-detail triangles and 94,346 at the distant setting. Those figures are for one copy of each source mesh.
5. `npm run catalog` renders isolated frames starting at 120 with Bloodshot, then assembles the thumbnail atlas. Mesh bytes and studio setup determine which stills need a new render. A simultaneous change to multiple source files can leave every unchanged thumbnail cached. `npm run workshop` shows the film still beside the packed model under the actual game lighting.
6. Use the resulting `M_NAME` in a scene or a clothing assembly. Add a contact record for any object the player should touch. Rebuild the engine, run tests, and check both a close-up and the chase camera.

The GLB has geometry and studio materials. The skating rig, outfit choices, animation blending, dynamic prints and collision are separate runtime systems. A generic GLB viewer will not display the assembled character or the city.

## Surfaces and prints

[finish.blood](../engine/finish.blood) creates eight tiling materials. [surfaces.mjs](../tools/surfaces.mjs) calls the Wasm export and packs a 256 × 2,048 RGBA strip. Red and green hold tangent normal components. Blue stores roughness and alpha stores cavity occlusion. The shaders also apply procedural grain, cel bands, halftone shadows, translucent lighting and a rim term.

The [print sheet builder](../game/prints.ts) composes signage, street materials, textiles, portrait features and Remix artwork. The [face](../game/faces.ts), [poster](../game/posters.ts) and [fabric](../game/fabric.ts) modules share the same texture array. Update the layer assignments and both shader paths together.

The standalone cover, lettering, monogram, social image, record sleeves and portraits are original AI-assisted illustrations. The source sheets and briefs are in [assets/source/art](../assets/source/art). [images.sh](../tools/images.sh) crops the sheets and writes delivery images and application icons. The social card is already in delivery form at [og.png](../website/public/og.png). Use the portraits as references for silhouette, skin, hair shapes, wardrobe and palette. The playable models are three-dimensional.

## Music, effects and film

The 21 recordings in [website/public/radio](../website/public/radio) are the canonical audio masters for builds. The [audio briefs](../audio) document the generation sessions. `bash tools/tracks.sh /absolute/path/to/wavs` normalizes and transcodes newer WAV masters using FFmpeg. Give each file the stem referenced by [the catalog](../website/lib/catalog.ts). The Web Audio mixer supplies the wheel, surface, landing and action sounds at runtime. No external audio is fetched during a release build.

The trailer combines an offline [Bloodshot skate assembly](../bloodshot/film/axle.blood) with real game renders. [stage.ts](../tools/stage.ts) builds a separate capture entry that drives the production rig, renderer and physics. The shipping bundle contains no test controls. For new captures install the full Chromium distribution with `npx playwright install chromium`. Keep the local website running on port 3000 or set `AC_URL` to its origin with the final slash.

```sh
bash tools/film.sh
node tools/press.mjs
bash tools/movie.sh
```

The first command writes a single preview. The last renders 120 Bloodshot frames, then 1,920 frames of play, and mixes the original music and titles into MP4 and WebM. The intermediate frames use several gigabytes and depend on your GPU. Pass `workshop`, `shoot`, `mix` or `webm` to the movie script to isolate a stage. Check [the timing file](../website/public/film/ride.vtt) after any editorial change. Review screen text, sound levels and both encodes before replacing published media.

[Three ways to skate](../tools/controls.mjs) sends scripted keyboard and mouse events, standard controller samples and Chromium multi-touch events to the regular game. Each captured frame advances the display clock by 1/60 second. Use the [performance tests](testing.md#profiling) for real-time measurements.

Run `bash tools/controls.sh` with the same site and Chromium setup. The `shoot` stage writes 480 keyboard, 450 Xbox layout and 524 touch frames. The `mix` stage cuts the three runs at 8 and 15.5 seconds and crossfades Sunskip, Pixel Punch and Chain Wake. It writes an H.264 version at 60 fps and a VP9 fallback at 30 fps. Keep the [chapter starts](../website/app/movies.tsx), [English captions](../website/public/film/controls.vtt) and forced keyframes in the [encoder](../tools/controls.sh) together.
