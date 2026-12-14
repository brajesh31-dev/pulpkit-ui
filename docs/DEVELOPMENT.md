# PulpKit developer guide

## Run the library locally

Use Node 22+ and Python 3. From the repository root:

```sh
npm test
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/gallery/` for the full gallery or a component directory for one standalone demo. These scripts have no runtime package dependencies. The browser-check tooling is pinned separately under [`tools/browser-dependencies/`](../tools/browser-dependencies/).

## Where to edit

| Change | Source |
| --- | --- |
| Touch, pointer, keyboard, form behavior, or drawing specific to Chop, Berry, Burst or Swatch | The component’s `element.js` beside its standalone bundle |
| Harvest Window | `harvest/harvest.js`, its authored standalone implementation |
| Shared rendering, geometry, timing, audio, and element helpers | `core.js` |
| Embedded fruit assets | `art/` |
| Generated component copy, examples, and catalog metadata | `tools/spec.mjs` and `tools/docs.mjs` |

The build picks a component-local input first. The legacy `src/elements/` path is a migration fallback, not a second file to edit. Keep public names, form values, events, and import paths backward compatible. If the change touches third-party material, preserve required notices and document the actual rights; do not infer asset licenses from the code license.

## Change and verify one file at a time

1. Reproduce the problem in an isolated demo. Write down the correct input, state, event, and form behavior before changing the visual response.
2. Make one authored-file change. Run the narrow check, then run `npm run build` if generated outputs are affected. Inspect and commit regenerated artifacts separately, one file per commit. Use a candidate branch for changes whose source and artifacts need to land together so the default branch stays deployable.
3. Run `npm test` for build/readme determinism, entry resolution, and syntax. Use `npm run check:package` to install the resulting archive offline and validate its export paths. Neither command publishes anything.
4. With the local server running, use `npm run test:browser` for touch, keyboard, and form regressions. For the cross-browser job, use the pinned tooling in [`tools/install-browser-tests.sh`](../tools/install-browser-tests.sh) and its supported environment. See [testing](TESTING.md) for the limits of automation.
5. Before release, verify the same final commit in GitHub Actions and confirm Pages and each intended distribution channel separately. Preserve existing tags, reports, and notices. Do not commit downloaded browsers, archives, logs, or credentials.

For the browser/engine ownership split, see [architecture](ARCHITECTURE.md). For accessibility behavior and reduced motion, see [accessibility](ACCESSIBILITY.md).
