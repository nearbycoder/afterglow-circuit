# Make something in Prism Bay

The game ships with two player editors and a separate local development tool. None sends your work to a server.

## Add a skate line

Open Routes, start recording and skate through your desired start, turns and finish. Place gates with P, D-pad down or **+ Gate**. Stop in Routes, pick the rules, title and time limit, then save and ride it. Use Share for an `AC1-line-` code. The studio uses `AC1-art-` for layered prints. Both validate their own payloads.

To contribute a built-in event, start with [courses.ts](../worlds/courses.ts). Route points are world XYZ positions in metres. A gate adds a capture radius and a wall reference. `design` builds the event and `story.ts` supplies the title, caller and dialogue. Keep IDs stable because records and recordings refer to them. Add hints for hidden approaches in [approach.ts](../worlds/approach.ts). Follow [the voice guide](voice.md). Validate the route on the street, then add the approach to [the automated rider](../tests/rides.ts).

## Record a home race

[The invitations](../worlds/rivals.ts) connect each crew member to their home district’s sprint or circuit. Set the starting lane, target speed in metres per second and trick choices in [the recording tool](../tools/rivals.ts). Move keys count gates already crossed. Keep the starting lane within five metres of the regular start. Use a free local slot when changing homes.

Run `npm run tapes` after building the current city and physics. The tool drives real inputs into the Blood module with moving traffic. It rejects a missed gate, a fall or a file that fails the guest replay validator. Inspect an individual ride with `TRACE=Val npm run tapes`. Commit the generated files in [rivals](../website/public/game/rivals) and [pace.json](../worlds/pace.json) with the source. Rebuild the browser bundle and run the roster tests to check every rider can beat each time.

## Place new objects

Run `npm run workshop` after installing the Node dependencies. Open [the editor](http://127.0.0.1:4823/), select Streets and pick a district. The map shows collision surfaces, rails, collectibles and installations. Click to focus. Choose a deck, launch ramp, roll-in, rail, palm or decorative mesh. Press **+ Add**. Moving the map cursor with an item selected moves the item. Deselect to change the focus alone.

Drag the view to orbit and scroll to zoom. Edit coordinates and dimensions on the right. Pick a skater, adjust the physics sliders and select **Ride here**. WASD and Space drive the test. Press **Pause**, then **Step** to advance one tick. The inspection numbers show world-relative height, local X/Z, speed, mode and vertical velocity. Sliders are temporary. The test uses a single district and static colliders. Return to the full game to check traffic, neighboring districts and campaign routes.

Export the JSON. Back up any uncommitted additions before replacing [worlds/additions.json](../worlds/additions.json). This example places a north-facing kicker on the clear part of the market road.

```json
[
  {
    "zone": 0, "kind": 1, "x": 0, "y": 0, "z": 96,
    "w": 3.5, "h": 2, "d": 8, "turn": 0, "tint": "#ffb022", "mesh": 0
  }
]
```

| Field | Meaning |
| --- | --- |
| `zone` | Old Quarter 0, Neon Mile 1, Rustwater Docks 2, Skyline Gardens 3, Spillway 4, Switchyard 5, Cloudline 6 |
| `kind` | Deck 0, launch ramp 1, roll-in 2, grind rail 3, palm 4, decorative mesh 5 |
| `x, y, z` | District-local base center. A rail uses these as its first endpoint. |
| `w, h, d` | Full dimensions in metres. A rail uses these as its absolute second endpoint within the same district. A palm uses height. |
| `turn` | Quarter turns clockwise from north for ramps and scenery. Decks remain axis aligned. |
| `mesh, tint` | Mesh ID for decoration and a six-digit RGB tint. The palm constructor uses its own palette. |

The [validator](../tools/drafts.ts) accepts up to 96 additions per district. The [Blood constructor](../engine/workshop.blood) creates draw records and matching collision for playable pieces in both preview and build. Decorative meshes have no collider. For a nonrectangular object, author the visual and the simplified physical shape in Blood. Keep routes clear of accidental obstructions.

```sh
npm run engine
npm run bundle
npm test
npm run test:roster
```

## Build a new block in Blood

Read [the street kit](../engine/avenue.blood) and [the district builder](../engine/city.blood). `Scene.solid` emits a box and its contact shape. `Scene.rail` takes two endpoints. `Scene.kicker` takes the center of the enclosing volume, dimensions, direction, color and a launch flag. The workshop adapter converts a base height to this center. Keep constructions local, then apply `center(id)` once before submission. The city stream reserves 48,000 stamps and 5,000 shapes per district.

A new block fits inside an existing zone. A new district also needs an entry in the catalog, map bounds, a spawn, a constructor, a link to adjacent streets, NPC paths, music and printable layers. Update the seven-zone loops, the three-wall and eighteen-chip ID ranges, save migration, tests and chapter selection together. Use a new ID at the end of the catalog.

## Change a skater

1. Pick the nearest existing body and define a look in [the roster](../website/lib/catalog.ts). The six movement values tune push, steering, lift, glide, trick efficiency and balance.
2. Use `Profile.look` in [save.ts](../game/save.ts) to set the default jacket, hem, print, hair and accessories. The user’s unlocked outfit edits overlay these defaults.
3. Fit parts in [the rig](../engine/rig.blood), [portrait](../engine/portrait.blood), [wardrobe](../engine/wear.blood) and [skates](../engine/blades.blood). For a new silhouette follow [the mesh guide](assets.md). Keep facial ink on the face plate and inspect the head at every angle.
4. Check the live turntable on the site and in Crew. Cover push, crouch, spin, rail, ledge, both sides of a wall kick and a manual. Keep the rig under 384 stamps. Run the pose and ride suites. Adding a thirteenth identity also requires new face layers, art, ID limits, wardrobe defaults and ghost validation.
