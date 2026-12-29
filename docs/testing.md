# Test the street

Install the two dependency trees as described in [building.md](building.md). Use `npm run setup -- --engine-only` for the Blood unit tests. Run all commands in the repository root.

```sh
npm test
npm run test:roster
```

The first command performs two TypeScript checks, Blood unit tests, save validation, mesh and LOD checks, pose sampling, input and timing checks, keyboard and controller remapping, 24 speed and heading checks for practice marks, 84 untimed chains with retries and bails, replay tests, cable rides, rail clearance, pedestrian sampling, all 157 story and local events, and all 12 lessons at five input delays with one rider. `AC_SKIP_BLOOD=1 npm test` exercises the checked-in Wasm without invoking the compiler. `ROSTER=1 npm test` adds the full twelve-rider route matrix to the same run.

[Input response](../tests/response.ts) dispatches 1,440 quick jumps across keyboard, mouse, touch, and gamepad listeners, ten display frequencies, three simulation speeds and twelve timing offsets. Each must trigger once on the next Blood tick. Separate cases check brief touch and controller deflections, immediate release, cancellation and the transition from Play now with A or Menu held. This test starts at input dispatch. It excludes hardware, browser sampling delays and screen presentation. The mixed-input browser test also checks a held stick during a mouse gesture, keyboard braking, and avoiding duplicate jumps on a device change. F3 shows both axes, total jumps and the held action mask in hexadecimal.

[Control layout](../tests/layout.ts) checks all 81 touch slot pairs alongside the keyboard and Xbox assignments. [The browser test](../tests/browser/thumb.spec.ts) moves Jump and Grab with tap, drag and gamepad inputs, reloads, performs the new swipe and checks that an immediate tap on Help is recognized. It verifies one audio toggle per tap and checks for accidental activation after a canceled tap.

[Straight pushes](../tests/straight.ts) compares all ten opening splits from centered controls with 120 runs using signed 3°, 6° and 9° offsets across the roster. [Input changes](../tests/browser/straight.spec.ts) exercises the same control on a simulated Xbox pad and, in Chromium, moves a touch contact through the on-screen stick. Blood checks both edges of the curve, symmetry, response during a slide and raw balance input.

[Keyboard slalom](../tests/slalom.ts) measures lateral error at 3,168 gates per steering curve. A pilot on level ground makes binary key decisions every 50 to 167 ms with each skater. The three lanes include minor corrections, alternating corners and large changes of direction. Compare the mean, 95th percentile and number of corrections with instant steering. These figures describe repeatable simulated inputs. Use hands-on testing to judge comfort.

[Lesson runs](../tests/lessons.ts) use the ordinary skating controller with no position edits. The pilot waits 4, 7, 12, 17 or 23 frames at 30 Hz before responding to each new step. The full matrix includes 720 runs, separate from the 1,884 story and local rides.

[Trick stamps](../tests/stamps.ts) checks all 40 moves against street contacts and a separate preview. It verifies independent rider state, clean stamps and backwards-compatible saves. [Preview framing](../tests/framing.ts) samples packed mesh vertices across the move and checks the slanted panel edges. The full roster covers 480 guided practices and 230,400 views.

[Rail catches](../tests/catches.ts) test the visible root in the plane perpendicular to travel at 30, 60, 90, 120, 144 and 240 Hz. The 2,592 cases include different heights, approaches, speeds and assistance levels. Another 2,592 jumps leave a rail one to seventeen ticks after catching it. The tests bound the fastest one-frame correction, check for overshoot and require upward motion on every jump. Three steep outgoing rails check the velocity of a launch.

[Rail clearance](../tests/clearance.ts) sweeps the skater's height and width along each static rail and unlocked Remix line. It tests decks, ramps and curved banks including crests. It also sends the Blood rider over each two-part light rail in both directions and checks for exactly one catch.

[Camera checks](../tests/chase.ts) project the skater into the view at 30 Hz and check the lens against solids, ramps, banks and lifts. The ride test follows each line with an ordinary chase view, a landscape orbit and a faster portrait orbit. A drop of more than two metres in a single sample, a distance below 1.2 metres or a pan above 0.31 radians in one orbit sample fails the test. Relay runs use the chase view. Set `LENS=1` to enable these checks for a standalone run. `TRACE_CAMERA=1` includes examples of sharp changes.

[Tram clearance](../tests/cover.ts) sends the crew under the Old Quarter span at 97 km/h. Across 4,272 views, rays from animated mesh vertices must clear the fascia without using a cutaway. The test checks both directions of rotation, three zoom levels, landscape and portrait and six refresh rates from 30 to 240 Hz.

[Replay tests](../tests/history.ts) wrap the eight-second buffer four times, check every half tick and compare the original rider, contract and colliders after playback. [Crowd tests](../tests/crowd.ts) compare the two layouts for moving-scene output in all seven districts. The [browser replay test](../tests/browser/history.spec.ts) performs a real trick, switches among keyboard, Xbox and touch, checks camera angles, saves a picture and resumes the paused contract. On Chromium it also taps the angle control immediately after five camera swipes.

```sh
node tools/node.mjs tests/history.ts
node tools/node.mjs tests/crowd.ts
npm run test:browser -- history.spec
```

## Reproducing a ride

[The pilot](../tests/lines.ts) supplies a virtual analog stick and button inputs to the actual kernel. [Approach waypoints](../tests/rides.ts) let the pilot take a ramp or route around a block. The pilot gets no position corrections, skipped gates or time extensions. Its success shows that an objective is reachable under those inputs. It does not establish that a first-time player will find the route, or that a campaign takes a particular number of hours.

```sh
LIVE=1 SKATER=3 FILTER='^chapter-0-4$' TRACE=1 node tools/node.mjs tests/lines.ts
node tools/node.mjs tests/assets.ts
node tools/node.mjs tests/control.ts
node tools/node.mjs tests/response.ts
ROSTER=1 node tools/node.mjs tests/stamps.ts
ROSTER=1 node tools/node.mjs tests/framing.ts
node tools/node.mjs tests/rig.ts
node tools/node.mjs tests/ghost.ts
node tools/node.mjs tests/rivals.ts
node tools/node.mjs tests/race-clock.ts
node tools/node.mjs tests/racefile.ts
node tools/node.mjs tests/cables.ts
node tools/node.mjs tests/residents.ts
node tools/node.mjs tests/profile.ts
node tools/node.mjs tests/layout.ts
node tools/node.mjs tests/stream.ts
node tools/node.mjs tests/practice.ts
ROSTER=1 node tools/node.mjs tests/lessons.ts
node tools/node.mjs tests/endless.ts
```

`LIVE=1` includes moving objects. `STORY=1` preserves progression between calls. `ALL=1` reports every finish. `SECONDS_PER` changes the pilot’s maximum observation time for a long course. Test an edited landing by hand as well.

[Gate recordings](../tests/lines.ts) cover 87 gated events across 12 riders. The full run writes and reads 1,044 files and compares every packed pose and split. [Guest races](../tests/racefile.ts) check a win, loss and exact tie, profile isolation, wrong-rider recordings and malformed files. [Clock migration](../tests/race-clock.ts) follows a 24-minute ride from an earlier build through a save and reload.

[Home races](../tests/rivals.ts) check all twelve recordings against the correct rider, route and clock. A first run behind the crew still earns a best. The test switches between crew, personal and imported ghosts, then rejects a swapped recording and retries. The full roster must beat all twelve targets on [normal lines](../tests/lines.ts). The browser test starts by touch, retries on an Xbox layout and finishes by keyboard.

[Radio relay tests](../tests/relays.ts) ride 419 gates seven times per rider. Direct input and binary keyboard presses at 100 ms intervals each get one pass focused on the route and a second pursuing every signal. The other three passes use the controller, touch and wide forward angles. All seven use the same physics, traffic, time limits, camera and packed ghosts as a player. The full roster adds 672 finishes and 516 signal attempts on each of five passes. A second rider on a visiting tape replays the same controls under the same traffic clock to check exact ties, even after the first pass collects chips.

```sh
LIVE=1 LENS=1 STYLE=1 ROSTER=1 node tools/node.mjs tests/relays.ts
LIVE=1 KEYS=3 STYLE=1 LENS=1 ROSTER=1 node tools/node.mjs tests/relays.ts
LIVE=1 STICK=touch STYLE=1 LENS=1 ROSTER=1 node tools/node.mjs tests/relays.ts
LIVE=1 STYLE=1 FILTER=relay-5 SKATER=6 TRACE=1 node tools/node.mjs tests/relays.ts
```

## Browser tests

```sh
npx playwright install --with-deps chromium firefox webkit
npm run build
npm run test:static
npm run test:static -- --project=firefox --project=webkit
```

CI splits the Chromium suite into three groups and publishes after all three and the engine checks pass. To reproduce one group locally, append `-- --shard=2/3` to `npm run test:static` and change the numerator to the group number.

The static test command starts its own loopback host on port 4174 and closes it at the end. Pass the same `AC_BASE` to the build and test commands for a subpath. `npm run test:browser` uses the Vinext dev server and skips the static-only service worker check. To use a running release, set `AC_URL` to its full root URL with the trailing slash when invoking Playwright directly.

| Project | Purpose |
| --- | --- |
| `chromium` | WebGL 2 on SwiftShader, including a low-frame-rate stress case |
| `firefox` | Firefox with WebGL 2 enabled |
| `webkit` | WebKit. `AC_WEBKIT` can specify a compatible installed runner. |
| `vulkan` | Chromium WebGPU on a GPU with native Vulkan support |
| `dawn` | Chromium WebGPU via software Vulkan where available |

The browser suite exercises first launch, movement, the 3D trick book, stamps across reloads, a lost connection and recovery at the Neon Mile border, Xbox prompts, swapping keys and buttons across reloads, menus, hot swap and disconnect, a recorded ghost, wheel and controller zoom, slow stick motion, touch pinch and button chords and HUD sizes, the wardrobe, gallery, soundtrack, captions, photo export, lighting switches, backups and offline play. Test gamepads implement the browser Gamepad API. Multi-contact gestures use Chromium touch events. These tests do not measure real joystick wear, vibration, hand reach or hardware touch latency.

Run `npm run desktop` and then `bash tools/test-desktop.sh` in a Linux desktop session. The check uses temporary storage, accelerates above 18 km/h, opens a 3D preview, practices a front flip and verifies the saved move and record. It fails if the desktop package includes the browser kernel.

To test a local Workshop, leave `npm run workshop` running and run `node tests/workshop.mjs` in another terminal. A native Vulkan device is the default for the capture harness. Add `AC_SOFTWARE=1` for software rendering. The check selects a boot, loads all seven layouts, places a launch ramp, steps a ride, exercises undo and redo, then validates the exported collider with another instance of the Wasm kernel.

[Silent play](../tests/browser/audio.spec.ts) removes Web Audio or makes the audio constructor throw on use. Each run must accelerate, show the correct sound status, jump and keep the save controls available. When the desktop check finds Web Audio, it exercises the same ride again with `AC_NO_AUDIO=1`.

[The texture test](../tests/browser/atlas.spec.ts) checks a wardrobe edit against a full texture rebuild on the active WebGL 2 driver. It reads all nine levels on the four face plates and their two immediate neighbors. Differences above two channel values fail, as does any change to an adjacent base layer.

[The Remix test](../tests/browser/remix.spec.ts) imports a custom line beside a wall and adds a magenta burst to a fresh layer. It checks both the stored design and the rendered ink before and after a reload. Editing the same wall must update its print without awarding credit twice.

[Controller calibration](../tests/sticks.ts) checks drift rejection, both dead zones, the three response curves and migration from one shared zone. The [controller screen](../tests/browser/sticks.spec.ts) exercises the full measurement and confirmation flow. [Floating stick](../tests/browser/floating.spec.ts) uses browser taps plus Chromium multi-touch injection to check simultaneous acceleration and jumping, cancellation and a change of direction on both sides.

[Mouse controls](../tests/browser/mouse.spec.ts) holds a drag across a middle click, checks steering on both sides of the jump and exercises pointer lock when available. The test also simulates a denied request and checks that keyboard input still works.

[Controls film](../tests/browser/clips.spec.ts) opens the trailer with Y, selects each run with the controller bumpers and seeks backward across a chapter boundary. Direct links also run through a phone-sized tap check, six caption cues and the small-screen layout in both orientations. The trailer by itself must never request the controls film.

[Two-player exchange](../tests/browser/exchange.spec.ts) transfers a custom route through the actual download and file picker, replaces the active save with confirmation, keeps a line by touch and runs a rematch with an emulated Xbox pad.

## Profiling

Use an active Vinext server on port 3000, or set `AC_URL`. Run a hardware probe with a full Chromium install.

```sh
SIZE=1920x1080 PROBES=0-0,1-2,2-1,3-5,4-3,5-4,6-11 node tools/performance.mjs .tools/gpu.json
AC_GL=1 SIZE=1920x1080 PROBES=0-0,1-2,2-1,3-5,4-3,5-4,6-11 node tools/performance.mjs .tools/gl.json
node tools/first-light.mjs .tools/first-light.json
node tools/visibility.mjs
AC_GL=1 node tools/visibility.mjs
SAMPLES=30 node tools/response.mjs .tools/response.json
AC_GL=1 SAMPLES=30 node tools/response.mjs .tools/response-gl.json
```

Pairs are district and rider IDs. Set `LEVEL` to 1–4 and `TIMING` to sample seconds per probe. Record the driver, adapter, viewport, graphics level and FPS cap with results. A desktop probe measures that configuration only. Recheck after a cold load and after visiting adjacent districts.

[First Light](../tools/first-light.mjs) opens six fresh Chromium sessions and plays the first call from the job card to the results screen. Keyboard and mouse each get a separate pass. An injected standard Xbox pad and the Chromium touch protocol each get centered and off-center passes. The tool compares saved gate splits and finish ticks, checks the Xbox prompts and inspects both motor requests. A request to the simulated actuator cannot measure the feel of a physical controller.

[Visibility checks](../tools/visibility.mjs) render the same three scenes in pairs with a forced cutaway on and off. Juno’s hair must become visible behind the ramp and the tram sign. The unobstructed street must match within the color tolerance, including her clothing. Use the second command to check WebGL 2.

[Input timing](../tools/response.mjs) starts at a dispatched Space key, middle button or touch contact, or a simulated standard gamepad A press. It waits for the frame callback that submits a scene with the first jump, using F3 and a mutation observer outside the game. Each sample checks that only one jump occurred and resets before the next input. It records samples, frame counts and millisecond percentiles for each device. Warmup takes three jumps. The timer excludes physical input, display scanout and the time taken to present a submitted frame. A physical controller and a real touchscreen still need hands-on tests.

## Hands-on checklist

- Connect a standard Xbox controller after loading the game. Drive, open a menu, switch tabs, disconnect while pushing and return with the keyboard. Confirm there is no stuck input.
- Try a second controller, small stick movements and a worn center. Tune dead zone until the rider coasts straight. Check rumble on actual supported hardware.
- Try a phone in both orientations. Test thumb reach on both joystick sides, sliding between buttons, multiple fingers and interruption by the operating system. Inspect the device’s safe area.
- In all three control schemes, jump between rails, turn back near a wall, recover from a fall, retry a job, record a route and paint a wall. Check a backup on another device.
- Leave a district via a bridge, return after dark, then open and close Photo mode. Check that time, music, the camera and the last chain resume correctly.
