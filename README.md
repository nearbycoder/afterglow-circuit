# Afterglow Circuit

[![Juno Reyes above Prism Bay](website/public/og.png)](https://nearbycoder.github.io/afterglow-circuit/play/)

**[Play in your browser](https://nearbycoder.github.io/afterglow-circuit/play/)** · [Watch the trailer](https://nearbycoder.github.io/afterglow-circuit/film/ride.mp4) · [See the controls](https://nearbycoder.github.io/afterglow-circuit/#controls) · [Meet the crew](https://nearbycoder.github.io/afterglow-circuit/) · [Field guide](docs/playing.md) · [Contribute](CONTRIBUTING.md)

The city put a price on sitting in the square. Night Shift is throwing a free festival there. Get the lights back on, deliver a bag of pastries and find the quickest line across the harbor.

Afterglow Circuit is an open-source, single-player 3D inline skating game. Start a story call or ignore the dispatch and skate. Every district is open from the start. A modern browser with WebAssembly and WebGPU or WebGL 2 is all you need to play. No login, downloads or plug-ins are required to get started.

## First ride

Open **Ride → Crew lessons** to learn from the twelve skaters. Juno teaches the first jump, Bo takes you onto a dock rail and Teo shows you how to kick off a tunnel wall. Choose full, three-quarter or half speed. You can also practice your own line with **P**, **View + Y** or a long press on **Reset** in free roam.

In **Ride → Trick book**, pick a move, rotate your equipped skater and scrub through the animation. Choose **Practice** for a guided attempt on the street. The book remembers all 40 moves across your rides.

Hold **W**, push the **left stick** forward, or drag the **touch stick** up. The orange ramp in the center of the lane feeds a grind rail. Jump at the lip, spin and catch the rail on the way down. Try a manual when you roll off the far end. Press **Enter**, **D-pad down** or the **job card** to hear Val’s first call.

| Move | Keyboard and mouse | Xbox layout | Touch |
| --- | --- | --- | --- |
| Push, brake, steer | WASD or arrows, left drag to steer | Left stick | Stick |
| Look around | Right drag, wheel to zoom | Right stick, hold View to zoom | Drag the street, pinch to zoom |
| Jump twice | Space or middle click | A | Jump |
| Grab / spin / flip / special | J / K / L / I | X / B / Y / RB | Grab / Spin / Flip / Pro |
| Slide / manual / boost | Q / F / Shift | LB / LT / RT | Slide / Manual / Boost |
| Force a rail catch | Hold G | Hold left stick click | Grind |
| Turn back at speed | S + Q | Stick back + LB | Stick down + Slide |
| Remix / map / pause | E / M / Esc | D-pad up / View / Menu | Remix / Minimap / Menu |

See [the controls, accessibility options and scoring guide](docs/playing.md) for the rest. Press F8 on the street or choose **Ride with mouse steering** in Settings to steer continuously with the mouse. Hold left to push or right to look around. Open **Settings → Test sticks** to measure controller drift and choose a response curve. **Straight pushes** helps hold a line on a controller or touchscreen. **Touch layout** lets you rearrange all nine action buttons. **Floating joystick** lets a thumb start from the lower corner. In **Touch layout**, drag or tap any two actions to swap them. Settings also includes remapping, an optional offline download, save transfer and graphics controls.

## First broadcast · 0.1

- Skate seven connected districts in Prism Bay with 12 playable riders, 32 directed air moves, rail and wall variations, vaults, transfers and Switchbacks.
- Carry Prism FM across town in [eight radio relays](docs/playing.md#radio-relays). Chase all 43 optional signals or beat a friend's time on the 95-gate finale.
- [Race the crew](docs/playing.md#race-the-crew) straight away. Chase Val through the Old Quarter, then try five circuits and six more sprints on the local event board.
- Play 52 story calls and 105 local events. Race your best line, [trade a ghost file with a friend](docs/playing.md#trade-a-ghost), draw a custom route or try Endless Flow from any street. Check split times and trick stats after a ride.
- Find 126 chips, light 21 installations and dress each skater independently. Build layered artwork with the Remix editor. Exchange route and print codes directly.
- Tune into 21 original instrumental tracks. Open [Photo replay](docs/playing.md#photo-replay) to scrub back eight seconds, catch a move from four angles, or save a clean PNG.

This is a playable early release. The campaign is compact. The 10–15 hour story target is a longer-term goal. Community exchange uses route and print codes, `.acghost` files and [GitHub Discussions](https://github.com/nearbycoder/afterglow-circuit/discussions). Records are local. See [release notes](CHANGELOG.md) and the [roadmap](docs/roadmap.md).

[![A ride through the bay](website/public/stills/ride-1.webp)](https://nearbycoder.github.io/afterglow-circuit/play/)

## Run the checked-in game

Use [Node.js](https://nodejs.org/) 26.11.1 and npm. The lockfiles, compiled Blood engine, mesh bank, city files and delivery media are committed. A clean web build needs no external content service.

```sh
git clone https://github.com/nearbycoder/afterglow-circuit.git
cd afterglow-circuit
npm ci
npm --prefix website ci
npm run build
npm run preview
```

Open [the local site](http://127.0.0.1:4173/) or [start a ride](http://127.0.0.1:4173/play/). Serve the files over HTTP on localhost or HTTPS elsewhere. Opening the HTML from disk bypasses the asset loader.

For live editing of the Vinext/React website, run `npm run dev` and open the URL it prints. Run `npm run bundle` again after changing the game, gameplay data or shaders. The static build also packages the offline service worker.

## Build the engine and city

The [Blood](https://blood-lang.org/) simulation runs at 120 Hz. [Bloodshot](https://github.com/anomalyco/bloodshot) authors the geometry and renders the workshop sequence. Custom WebGPU and WebGL 2 renderers draw the world at runtime. The browser host handles platform APIs, audio, streaming and interface code. A Linux desktop build links the same Blood simulation as a native library.

On supported x86-64 Linux with Git, Bash, curl, tar and the project’s npm dependencies installed, run the following from the repository root.

```sh
npm run setup -- --engine-only
npm run engine
npm run bundle
npm test
```

For a full rebuild, install the [Bloodshot and media prerequisites](docs/assets.md), then run `npm run setup` and `npm run rebuild`. The pinned installer and staged content stay in `.tools/`. The [build guide](docs/building.md) covers the toolchain revisions, incremental builds, browser tests, Linux package, hosting paths and reproducibility checks.

## Make a district

Run `npm run workshop` and open [the local Workshop](http://127.0.0.1:4823/). Inspect every Bloodshot part against its real-time mesh. In **Streets**, pick a location, drop a ramp and start a test ride. Export your edits as `worlds/additions.json` and run `npm run engine`. See [the editing guide](docs/modding.md) for examples and headless tests.

| Source | Role |
| --- | --- |
| [engine](engine) | Blood physics, collision, scoring, contracts, camera math, pose rig, neighborhoods and residents |
| [bloodshot](bloodshot) · [assets](assets) | Authoring scenes, art inputs, GLB, mesh metadata and contact sheet |
| [shaders](shaders) · [game](game) | GPU pipelines, input, streaming, sound, editor, UI and persistent progress |
| [worlds](worlds) · [audio](audio) | Routes, story, district additions and original recording briefs |
| [desktop](desktop) · [website](website) | Linux host, marketing pages and browser entry |
| [tools](tools) · [tests](tests) | Build, workshop, film, analysis and automated rides |

[Engine API](docs/engine.md) · [Asset pipeline](docs/assets.md) · [Writing guide](docs/voice.md) · [Testing](docs/testing.md) · [Issue templates](.github/ISSUE_TEMPLATE)

## Credits and licenses

Code, generators, shaders and documentation are available under the [MIT license](LICENSE). Original creative assets are offered under [CC BY 4.0](ASSETS.md) to the extent the contributors hold rights. [Credits and provenance](ASSETS.md) describe the illustrated art, OpenAI Sound recordings, fonts, third-party software and player creations.
