# Changelog

## 0.1.0 · First broadcast

### On the street

- Seven districts, 12 playable riders, 52 Night Shift calls, 105 optional events and 12 crew lessons.
- Twelve local events now start with a crew opponent. Set your own best, watch the gap at every gate and win a star by matching their time. A fresh profile can race immediately.
- Eight Prism FM radio relays with 43 host challenges across 419 gates. The last route connects all seven districts. Compare your best set of signals and your quickest finish.
- Timed gate runs bring back collected chips in mint for the same Flow on repeat rides. Ghost races have a fixed finish time.
- Pull back on a rail to step off and stop. A short jump window stays open after dismounting. Braking cancels boost and automatic catches. The crew recorded fresh lines with the new brake.
- Replay the last eight seconds in Photo mode, scrub to a trick, change playback speed and save a picture from four angles. People crossing the camera fade during skating and step out of the shot for photos.
- Wide catches ease the skater and camera onto a rail. A pop off a lower rail lifts the skater on the first tick, including when a catch is still settling.
- Momentum-based inline skating at 120 simulation ticks per second. Directional air tricks, grinding, wall rides, ledge moves, buffered jumps, manuals, slides, boosts and Switchbacks.
- A 3D trick book with live input prompts, angle and playback controls, 40 practice starts, persistent stamps and a Full Set badge. Grind poses now keep one skate planted through a Unity and grab the lifted boot on a Makio.
- The opening prompts follow your input from Play now. A and Menu can stay held during loading without triggering an action on arrival. Short thumb corrections register between ticks, and taps work just after a swipe in Photo mode and the art editor.
- Drag or tap to swap any of the nine touch actions. Undo and reset the grid independently of keyboard and controller assignments. On-screen commands register on release even just after a swipe.
- Practice marks let you retry an approach or a cable grind without losing your entry speed.
- Endless Flow from any street with records for each district. Expand a finished ride for gate splits, speed, jumps, bails and distances by move.
- 126 discoverable chips, 21 persistent installations, a layered print editor, player routes and animated local ghost races with splits.
- Trade a best run as an `.acghost` file from Routes. Race a visitor on a story route, a local event or a shared custom course. Race clocks now count simulation ticks and recover exact splits from older recordings.
- An adaptive 21-track radio, procedural wheel and impact sounds, a live city clock, weather and a photo camera.

### Controls and access

- Look around while skating underneath a bridge. The camera lowers under the sign and eases around nearby posts. In tight corners the wall opens briefly around the rider.
- Watch a 24-second controls film alongside the trailer. Jump between keyboard and mouse, Xbox and touch with the chapter buttons or controller bumpers.
- Skate without sound when Web Audio cannot start. The Linux build checks for GStreamer’s automatic audio output before the first input. Settings explains how to restore sound.
- Progressive, instant and fine keyboard turns. Direction taps survive a frame boundary. Steering response affects full turns and keeps trick selection independent.
- Switching devices keeps the current rider portrait loaded. The Jump label stays legible after tapping on touchscreens.
- Test sticks shows live steering, camera and trigger inputs. Adjust the two dead zones independently, try one of three response curves or measure drift at rest before applying a suggestion.
- Floating joystick lets a thumb start in either lower corner. The center follows a long swipe so you can brake with a short return stroke.
- F8 enables continuous mouse steering during a ride. Hold the left button to skate, the right button to look and middle click to jump. Releasing the middle button keeps an existing drag going.
- Manual weather switches immediately with reduced motion enabled. Other lighting transitions now use real elapsed time even when rendering slows down.
- Held controls survive a switch between stick, mouse and keyboard. Keys take over one axis at a time. F3 also shows push, turn, jump count and held actions.

- Keyboard and mouse, standard gamepads with Xbox-style prompts, and a multi-touch layout with adjustable size, opacity and handedness.
- Optional lessons with live input prompts, three practice speeds and step-by-step goals.
- Saved key and gamepad remapping. Zoom with the wheel, hold View and use the right stick, or pinch the street.
- Separate difficulty, assist, balance, steering, camera, vibration, contrast, reduced motion, quality and effect settings.
- Local saves with validated export and import. An optional offline download stores the city and radio.

### Engine and tools

- Switching skaters and applying prints now rebuilds only the affected texture layers. WebGPU updates all four expressions in one pass.
- Pinned Blood and Bloodshot builds, WebAssembly and native Linux simulation, WebGPU and WebGL 2 rendering.
- Articulated skating poses, individually sculpted hair and streetwear pieces, painted facial details and an outfit turntable.
- A 126-part GLB kit, compressed level-of-detail bank, generated material maps, district compiler and local Workshop.
- Static website with a gallery, live crew viewer, radio previews, captioned trailer and a dedicated play route.
- Automated movement, asset, route, input, save, offline and cross-browser tests. See [testing](docs/testing.md) for hardware coverage and [the roadmap](docs/roadmap.md) for remaining goals.
