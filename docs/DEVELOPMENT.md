# Developer guide

## Setup

Use Node 22+ and Python 3. Clone the repository, run npm run build and npm test, then serve it with python3 -m http.server 8000. No runtime dependencies or install hooks are needed. Browser tooling is separately pinned in tools/browser-dependencies/requirements.txt.

## Change flow

1. Reproduce the issue in a component demo and record expected keyboard/pointer/form behavior.
2. Edit core.js for shared behavior, src/elements/ for element behavior, or tools/spec.mjs for API metadata.
3. Run npm run build; inspect regenerated bundles, docs, registry and llms.txt.
4. Run npm test and npm run check:package. For browser checks install the pinned tooling using tools/install-browser-tests.sh as used in Actions, then run the existing browser checks in their documented CI environment.
5. Add a regression assertion for each bug and verify the cross-browser matrix. Keep unrelated source and assets intact.

## Generated boundaries

Do not hand-edit component bundles, per-component README files, demos, registry.json, llms.txt or the skill core independently. The deterministic generator compares them in --check mode. Do not commit npm caches, downloaded browsers, archive outputs or credentials.

See [testing](TESTING.md), [architecture](ARCHITECTURE.md) and [contributing](../CONTRIBUTING.md).
