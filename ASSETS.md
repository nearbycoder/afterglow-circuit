# Creative assets

To the extent the contributors hold rights in them, the original game art, models, world designs, dialogue, story, cinematics, music, sound effects and screenshots are offered under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Credit “Afterglow Circuit contributors”, link to [the project](https://github.com/nearbycoder/afterglow-circuit) and the license, and describe your changes. The license applies to the creative output of the procedural generators. The generators, shaders, game code, editor code and documentation are under the [MIT license](LICENSE).

## Provenance

* The Bloodshot mesh bank is authored in `bloodshot/prismkit`. Rebuild it with `npm run assets`. Bloodshot and Blood are third-party open-source tools. Their sources and licenses remain in their upstream repositories.
* The original illustrated cover, game title, monogram, portraits, record sleeves and social card use built-in OpenAI image generation. The files and art briefs are under `assets/source/art`, with the social card at `website/public/og.png`. The presentation uses the original static illustrations alongside real-time 3D gameplay. `tools/images.sh` produces WebP delivery files.
* The instrumental Prism FM recordings were made with OpenAI Sound for this project. Their prompts and seeds are in `audio`. Compressed masters in `website/public/radio` are the canonical audio inputs for an offline build. Generative services are not required to build or play. The seeds document the sessions and do not guarantee identical regenerated recordings.
* The Barlow, Barlow Condensed, Anton and Space Grotesk font packages have their own SIL Open Font Licenses. See `website/node_modules/@fontsource/<family>/LICENSE` after installing. The static build copies licenses for the delivered fonts into `fonts/` and licenses for the bundled UI packages, including Lucide and React, into `licenses/`. The gamepad diagram and button graphics are drawn in the project. Xbox is a Microsoft trademark used to identify the control layout. This is an independent project.
* [Blood](licenses/Blood.txt) and [Bloodshot](licenses/Bloodshot.txt) use the MIT license. See the compiler’s [third-party notices](licenses/Blood-notices.md). The GLB optimization stage uses [meshoptimizer](https://github.com/zeux/meshoptimizer). The video assembly uses FFmpeg. The release contains the output of these tools.
* Players retain their own creations. The editor stores work on the device. Exporting a design does not publish it or apply the project's license to it.

Some creative inputs are generated with AI. This notice makes no claim of exclusive rights to machine-generated material or to third-party trademarks.
