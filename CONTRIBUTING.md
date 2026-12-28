# Contributing to Afterglow Circuit

Try a route, sketch a print, improve a landing or build a new block. A precise report of a hard-to-read turn is useful even if you do not write code.

## Get a local build

Install Node 26.11.1, then run `npm ci` and `npm --prefix website ci` in a clone. Run `npm run build && npm run preview` to check the release at [localhost](http://127.0.0.1:4173/). The [build guide](docs/building.md) covers the Blood compiler and Linux host. See [asset production](docs/assets.md) for Bloodshot.

- [Player guide](docs/playing.md) for input and route codes
- [Modding guide](docs/modding.md) for levels, riders and event data
- [Engine API](docs/engine.md) for simulation and rendering
- [Writing guide](docs/voice.md) for calls, instructions and release text
- [Test guide](docs/testing.md) for browser tests and route reproduction

## Propose a change

Start a branch from main. Describe the district, player action and expected outcome. Keep the diff focused. Include any generator source, tests and the generated outputs used by the change. Keep `.tools/`, credentials, personal saves, local recordings and browser traces out of commits.

For a gameplay change run `npm test`. Use `npm run test:roster` when physics, collision or route geometry changes. For a browser change build the release and run `npm run test:static`. For visible changes attach small comparison images or a short clip and describe the controls and settings you exercised. If a target was unavailable, say which checks you could run.

Submit a pull request with the commands and results. A route code or the start coordinates help others reproduce the change. Please be constructive with players and contributors.

## Original work

Contribute only work you can redistribute under this project’s terms. Code and documentation use [MIT](LICENSE). Creative assets use [CC BY 4.0](ASSETS.md) where the contributor holds rights. Describe the original source, authorship, tools, use of generative services and any third-party obligations. Use original characters, recordings, marks and scenery. The editor’s sharing codes let players exchange work without transferring it to this repository.

Avoid posting a full save or personal information in an issue. For reports involving security or private data, use GitHub private vulnerability reporting when available.
