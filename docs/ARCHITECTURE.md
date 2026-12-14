# Architecture

`core.js` owns the shared WebGL2 fluid renderer, 2D drawing helpers, fruit geometry, animation clock, audio and custom-element base. `src/elements/` implements four distinct controls. The build embeds the core and each component's required WebP assets into a self-contained classic script. The first script sets `window.PulpKit`; later scripts reuse it. `tools/spec.mjs` is the component documentation and registry source of truth. `tools/docs.mjs` generates per-component pages, guides, `registry.json` and `llms.txt`.

Do not edit generated bundles directly. Rebuild from source and run `npm test`. Preserve the full MIT notice in each bundle and keep the artwork and behavior intact.
