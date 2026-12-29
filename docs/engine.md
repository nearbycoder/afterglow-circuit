# Engine architecture and API

[Blood](https://blood-lang.org/) owns the skating simulation, contact resolution, movement events, combo economy, contract progression, pose rig, world constructors, resident paths, camera matrices and surface baking. Its exports are the boundary between the browser and native builds. See [the pinned FFI guide](https://github.com/anomalyco/blood/blob/v0.0.23/docs/guide/ffi.md).

The project uses two platform hosts. The browser loads a self-contained Wasm module and TypeScript game client. Linux links the native static library to a WebKit web process extension. Both use the same TypeScript input, gameplay presentation, rendering, storage and audio code. Bloodshot is an offline asset tool.

## A frame on the street

1. [Input](../game/input.ts) gathers keyboard and pointer events and polls standard gamepads. A bounded [action queue](../game/intent.ts) carries presses and their directions until a simulation tick consumes them. Press edges and held masks are separate. A menu clears held controls and suppresses the button that opened it.
2. [The main loop](../game/index.ts) accumulates elapsed time in seconds. A frame contributes at most 125 ms. A hidden tab or menu clears the debt. Graphics caps govern drawing, while input and simulation still advance on display callbacks.
3. [The city](../game/space.ts) streams district buffers near the rider. At speed, the loader looks two seconds ahead. It shares pending downloads between the map and gameplay and backs off after network errors. At a missing boundary the simulation pauses without spending mission time. The browser’s online event clears retry delays. Each district indexes render clusters and overlapping collision shapes in 24 m cells. Moving objects append their current transforms and contact shapes. A pending district at a boundary stalls the step instead of letting the rider fall into an unloaded area.
4. [Motion](../engine/motion.blood) advances at 120 Hz. [Contact](../engine/contact.blood) resolves curbs, banking, roof edges, rails and walls. [Flow](../engine/flow.blood) awards points and applies balance and variety rules. [Contracts](../engine/contracts.blood) advance once per tick of an active event. The host collects UI notices, replay samples and sound cues.
5. [Playback](../game/playback.ts) interpolates positions and short angular arcs. It never interpolates IDs or a teleport. [Blend](../engine/blend.blood) handles changes of stance. [The pose rig](../engine/rig.blood) emits an articulated hierarchy of rigid parts using the rider’s active look.
6. [The render queue](../game/mesh.ts) groups transforms by mesh ID. The [WebGPU](../game/webgpu.ts) or [WebGL 2](../game/webgl.ts) backend uploads the view and used instance ranges, then draws the scene and post processing. The interface lives in the document, separate from the GPU canvas.

[Crew lessons](../worlds/lessons.ts) supply a launch point, heading and an ordered list of movement goals. [The coach](../engine/coach.blood) advances at most once a tick, using the motion and scoring events already produced by Blood. A second score in the same tick cannot hide a kick. Changing the lesson speed scales the simulation accumulator. Input polling, camera motion, menus and rendering stay at display cadence. [Practice marks](../game/practice.ts) keep a copy of approach and rail contact fields. Returning to one starts a new line with a clean score and the current outfit.

[The trick book](../game/trickbook.ts) replays an isolated [strip of pavement](../game/reel.ts) in the same kernel as the street. Two separate allocations hold the demo rider and colliders. Selecting a move simulates the takeoff and contact once at 120 Hz. The timeline reads those poses without mutating the live rider. The direction and action shown are the same inputs that generated the pose.

[Flow](../engine/flow.blood) keeps pending and completed moves in two pairs of 20-bit masks. Each integer fits in one 32-bit float without rounding. IDs 1–32 use slots 0–31 and IDs 43–50 use slots 32–39. A clean landing or a completed surface pose commits the pending mask. A bail clears it. [The host](../game/index.ts) merges new bits into profile stamps. A fresh drill starts with empty masks and requires its own successful contact.

[Contact settling](../engine/motion.blood) moves the visible skater and the camera together. The simulation locks to a rail on the contact tick. A cubic curve brings the previous visible path to the contact over 8–18 ticks, depending on the gap. Jumping interrupts the grind immediately. A downward correction can use at most 74% of upward travel on the first ticks, so a pop off a lower rail is visible at once. Ghosts carry the resulting offsets in their existing pose channels.

A firm brake cancels boost, slows rail travel by up to 21 m/s² and releases the contact as speed falls below 5 m/s. [The contact solver](../engine/contact.blood) skips passive catches while braking. An explicit grind can still request a catch. A dismount leaves 143 ms of jump grace at standard assistance. A lighter pull on a stick can trim speed without dismounting.

[The cover](../website/app/handset.ts) records which device activated a play link and the current button mask in tab storage. [Arrival](../game/arrival.ts) removes this entry when the game opens. It expires after a minute. Only buttons still held through that first poll are suppressed until released. A brief thumb movement that returns to center before a simulation step gets one sample. A turn already applied ends on release. Cancel, blur and restart discard outstanding movements.

The keyboard carries a direction tap through the next simulation step, even if the key comes up between frames. [Carving](../engine/motion.blood) samples a signed turn duration at the midpoint of each 120 Hz step. A release or reversal clears it. The camera, tricks, takeoff and balance keep the original inputs. A stick, touchscreen or deliberate drift skips the keyboard curve. Turn gain multiplies yaw rate after normalization to keep the full slider usable at the edge of the stick.

[Straight pushes](../engine/motion.blood) shapes the heading in the local frame of the left stick. The host chooses the tangent of 3° for a controller or 6° for a finger by default. At positive throttle that tangent times throttle gives the horizontal limit for holding a line. A cubic joins zero slope there to unit slope at the outside edge. The same tick redistributes the unused lateral magnitude to forward drive. The original axes still choose tricks and feed the balance meter. No additional timer, steering target or course data enters the curve.

[PadReader](../game/bindings.ts) applies independent radial dead zones and response curves, then emits a shared frame of edges and held states. [Test sticks](../game/sticks.ts) reads the raw and filtered values of that same frame. Measurements are temporary until accepted. A 450 ms settling period precedes sampling. Each suggested radius covers the peak tilt plus three percentage points, with a minimum of 6%. The panel rejects a large tilt, a moving stick or a controller change. The [floating stick](../game/gesture.ts) measures displacement in CSS pixels and moves its origin by any distance beyond full travel. Contacts that begin on buttons and active camera gestures keep their original owners.

### Following the skater

[Chase](../game/camera.ts) looks for a clear path from the skater to the lens. Under a tram span it checks the underside over the full horizontal reach of the camera. That keeps a fascia above the skater even if the center of the view already clears the structure. During a manual orbit it also probes ahead along the direction of travel. If an obstacle would force an abrupt turn, the camera tries a smaller step in angle and height and checks the new sight line at three heights on the rider.

In a tight corner the lens can have room to move while the skater stays behind a pillar. For that frame the camera stores the moving vehicle mask size as `-(1 + size)` in `view[55]`. [Zone](../game/space.ts) adds 32 to the material field of nearby static scenery in the draw queue. The [shared shader](../shaders/finish.shared.wgsl) reads the original material from the lower five bits. The extra bit allows a halftone opening in front of the skater, above the ground. Clothing and wheels keep their normal coverage even when they share a material with a building. Reflections and shadows retain the full geometry.

### Photo replay

[RideHistory](../game/history.ts) stores 961 time samples, including both ends of an eight second window at 120 Hz. Each sample holds rider fields, the street clock and weather. A separate interpolation buffer supplies the [photo camera](../game/photo.ts). It finds trick starts from the pose timer and sets a cue near full extension. [Four camera presets](../game/snap.ts) test sight lines against the loaded district shapes. A front view accounts for spins and flips at the selected instant.

[MovingCity](../game/living.ts) rebuilds a preview from the chosen pose in scratch space. It leaves the live collider list, contract, score and player state untouched. The ring resets on placement and stays in memory only. It does not store textures, one-shot particles or other racers.

[Foreground](../game/crowd.ts) stages residents close to the rider until the camera has its final position. The sight line to the rider tests four heights per person. A shared screen-print fade keeps their whole outfit together. After sorting instances by mesh, the draw queue stores up to one quarter of a unit of coverage in the fractional part of the mesh field. The shader rounds back to the integer mesh index. A photo omits a resident who would cover the subject.

### Live stops

[Radio relays](../worlds/relays.ts) store points relative to a district, a host cue and one target for each leg. The compiler flattens the points into the ordinary gate buffer. Limit each route to 96 gates for the save and ghost formats. The last point of a leg becomes its station.

[Run](../game/mission.ts) passes the station's one-based final gate, counter and target to [Blood](../engine/contracts.blood). Blood tracks the best increase in that counter during the leg and settles the signal on the tick the skater crosses its last gate. The next tick samples a fresh baseline, so an arrival bonus cannot satisfy a later score target. The clock extension is zero against a local or visiting ghost. The host saves the largest number of signals won in any single finish independently of the fastest recording.

A gated run owns its own set of picked-up chips. [Markers](../game/marks.ts) grants the same Flow on every attempt and only adds new pressings to the profile. This keeps the second ride from losing speed because the first run collected a chip.

## Coordinates and records

Distances are metres. The origin is the center of the Old Quarter, +X points east, +Y is up, and north is −Z. Yaw zero faces north and positive yaw turns right. Angles use radians. The rider position is the skate contact point. A district is 288 m across. [The catalog](../website/lib/catalog.ts) and `center` in [city.blood](../engine/city.blood) agree on district IDs and offsets.

| Record | Representation |
| --- | --- |
| `Rider` | Contiguous float32 values. [Generated indices and defaults](../game/schema.ts) are `R` and `R0`. |
| `Look` | Contiguous uint32 values, palette colors as packed RGB. `L` and `L0` define the indices and defaults. |
| `Contract` | Float32 objective, timer, pursuit and result fields. `C` and `C0` are the generated bindings. |
| `Stamp` | 20 float32 values. Three local axis vectors with translation in the fourth component, RGB and material, UV repeats, texture layer and mesh index. |
| `Shape` | Eight float32 values in the order kind, x, y, z, width, height, depth, tag. The last three dimensions of a rail are the second endpoint. |
| `Gate` | Five floats for position, radius and installation reference. |
| `V` | Three float32 coordinates. |

Shapes include solid boxes (1), ramps (2), rail segments (3), curved banks (4), springs (5), lifts (6), obstacles (7), installations (10) and two classes of collectible (11 and 12). Ramp tag modulo four gives the rise direction, clockwise from north. Adding four gives the ramp a launch lip. All scene writers use [scene.blood](../engine/scene.blood).

## ABI reference

Use [Kernel](../game/kernel.ts) as the calling example. The browser instantiates Wasm, runs `__wasm_call_ctors` once, and reserves aligned memory via `blood_alloc(bytes,16)`. A Blood slice crosses this ABI as an address and an element count. A struct argument is an address. Treat counts as records, except for arrays of scalar values. Reacquire views after operations that may grow memory.

| Export | Inputs and result |
| --- | --- |
| `ac_step` | Rider, shapes, push axis, turn axis, held mask, pressed mask, yaw delta. Advances one 1/120 second tick. |
| `ac_reward` · `ac_bank` | Credit a move ID and base amount, or close the rider’s current combo. |
| `ac_contract` | Contract, rider, gates and local light mask. Updates progress and outcome in the contract. |
| `ac_view` | 56-float view block, eye XYZ, yaw, pitch, aspect, vertical field of view and shadow span. Writes view and sun matrices and camera fields. The host adds the chase subject in the final four floats. The XYZ values mark the torso. W sets the halftone cutaway radius on traffic with a negative print layer. Photo mode resets that radius. |
| `ac_pose` | Rider, look, output stamps and detail flag. Returns written stamp count. The host reserves 384 stamps per full rig. |
| `ac_district` | Zone, stamps, shapes and two uint32 counts. Builds the authored district. |
| `ac_layout` | Zone, ten-float addition records as one float slice, stamps, shapes and counts. The editor and city baker both call this entry. |
| `ac_live` | Rider, zone, clock, local light mask, output stamps and shapes, output counts. Generates moving traffic and interactive structures. Two words report stamp and shape counts. With a 68-word buffer, word 2 counts residents and words 3 onward give consecutive start and end offsets in stamps. |
| `ac_walks` · `ac_neighbors` | Sample eight resident path positions by zone and phase, or emit the twelve resident looks into a caller-owned array. |
| `ac_harbor` | Fills backdrop stamps. The game shares these across streamed districts. |
| `ac_finish` | Material index, square edge in pixels and output byte slice. Returns bytes of RGBA surface data. |

Bits 1, 2, 4, 8, 16, 32, 64, 128 and 256 represent Jump, Boost, Slide, Manual, Grind, Grab, Spin, Flip and Special. Directional axes are clamped to ±1. Only the first tick of a press receives its edge. Other ticks receive the held mask. Compare [bindings.ts](../game/bindings.ts) to the Blood constants when adding a move.

The Linux [bridge](../desktop/bridge.c) checks alignment and ranges before invoking the native subset of exports. Build tools still use Wasm for offline city and surface generation. [native.ts](../game/native.ts) adapts the native buffer to the same platform interface. Rebuild both targets after changing ABI records. Never hand-edit the schema.

## Rendering

The model bank stores attribute planes as quantized 16-bit values and delta-coded indices. Each mesh has its own quantization scales and a measured error for its optional reduced index set. Instancing batches select the finer mesh whenever any projected instance exceeds the error budget. Packed files use gzip. [The loader](../game/mesh.ts) validates counts, indices, finite bounds and exact stream length before allocating GPU buffers.

[Shared WGSL](../shaders) contains the lighting, material and post-processing functions. [The build translator](../tools/glsl.mjs) handles the subset used by these functions. The vertex and fragment entry points for each API supply their own bindings. The twelve switches and quality flags are in [effects.ts](../game/effects.ts). Low detail skips screen-space occlusion and haze, reflection and bloom. The reflected scene is culled when water is outside the view. Photo mode renders only when its view changes.

[Character plates](../game/faces.ts) draw four expressions per rider at 256 × 256. Initial load builds all nine texture levels for every layer. Later face, clothing and mural edits rebuild just the affected layers. WebGPU uses a single compute pass for a contiguous group. WebGL 2 uses a reusable 2D texture and copies its levels into the target slice. The staging texture and read framebuffer are released with the renderer.

The city stream begins with four little-endian uint32 values, magic `0x54434741`, format 1, stamp count and shape count. Uncompressed stamps and shapes follow. The packer validates capacity and finite data. [The marker audit](../tools/audit-zones.mjs) regenerates the route lookup table and rejects buried or unsupported targets.

## Storage and audio

[Profile](../game/save.ts) stores a versioned JSON document in `afterglow-circuit:1` on the current origin. Saves filter invalid local entries. Imported files are validated before an explicit replacement. [Ghost](../game/ghost.ts) stores the best recording in the `tapes` object store of `afterglow-runs`. Samples use 20 Hz, quantized pose channels and an independent outfit. The collision body stays live only for the actual player.

Blood counts race ticks at 120 Hz. Elapsed time and gate splits come from the tick count so a long ride cannot accumulate an error from repeated floating-point addition. [Clock migration](../game/race-clock.ts) recognizes exact readings from the old accumulator and recovers their tick counts for existing records. Saves write the tick count alongside the time.

[Ghost exchange](../game/racefile.ts) uses an `ACG1` header, a little-endian uint32 byte count and up to 8 KiB of UTF-8 JSON. The JSON carries the event ID, rider index, finish and split ticks, and an optional custom course. The body has one pose for every six ticks, rounded up, with a 24-minute limit. Each pose holds 43 little-endian signed 16-bit channels in the order defined by `motion`, `turns` and `states` in [Ghost](../game/ghost.ts). The reader checks lengths, bounds, action IDs, times and positions near each gate. It builds the outfit from the local crew catalog. A recording can be edited and cannot certify a competitive result.

[Crew races](../game/pacer.ts) load a compressed ACG1 recording on selection. The loader checks the course, skater and exact duration against the shipped tick table before caching a recording. A missing or incompatible clip falls back to a local time trial. Only the optional offline pack fetches the whole set. Pink crew ghosts replace the reference splits for that ride and leave the regular event clock and record rules intact. Choosing a blue personal ghost separately sets the clock to the local best.

[Exchange](../game/exchange.ts) keeps one visiting ghost in memory. Players may keep its course separately. A guest race compares splits against the file and bypasses the best-time, recording and mission reward writes. A local best uses a recording only when its time and rider still match.

[Radio](../game/audio.ts) owns the Web Audio graph and two streaming decks. A user gesture unlocks playback. Track selection follows the district or the player’s manual choice. Movement, surface and event signals modulate the mix and original synthesized effects. Backgrounding suspends sound. The release worker can store the full music library on request and handles byte-range seeks from local data.

## Determinism and profiling

Compare the same inputs at tick boundaries. The simulation tests use fixed inputs and controlled traffic time. Real input arrival, frame timing, storage, music and GPU output vary by platform. Telemetry is local. Press F3 for renderer, FPS, instance count, streamed zones and rider state. [The test guide](testing.md) describes route traces, hardware benchmarking and browser test configurations.
