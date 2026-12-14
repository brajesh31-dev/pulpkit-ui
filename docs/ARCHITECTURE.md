# Architecture

## Source layers

| Layer | Responsibility |
|---|---|
| core.js | WebGL2 nectar, geometry, 2D fallback, clock, audio, shared custom-element base |
| src/elements/ | Control-specific hit testing, pointer and keyboard behavior, state and form integration |
| art/ | Embedded WebP fruit sprites |
| tools/spec.mjs | Component documentation and registry metadata |
| tools/build.mjs | Deterministic standalone bundles and skill core |
| tools/docs.mjs | Generated demos, component documentation, registry and agent index |

## Runtime flow

```text
Pointer / keyboard / programmatic property
             |
       FruitElement + component state
             |
     Physics and renderer + shared clock
             |
     Canvas/WebGL2 + synthesized audio
             |
   Accessible state, events and form value
```

A component registers its browser custom element and carries the needed engine and sprites. The first loaded bundle establishes window.PulpKit; subsequent bundles reuse it. The form-associated controls expose values through ElementInternals. Input and rendering should remain independent of business authorization and server validation.

## Build and delivery

Source changes are rebuilt into standalone classic scripts. The root package entry imports the four bundles; per-component exports avoid unnecessary controls. The registry carries individual scripts and the MIT license, and the agent skill carries a shared core and starter. Generated outputs must match the deterministic generators. Keep all source and artwork intact unless a documented behavior change is needed.

See [development](DEVELOPMENT.md), [performance](PERFORMANCE.md), [API](API.md) and [testing](TESTING.md).
