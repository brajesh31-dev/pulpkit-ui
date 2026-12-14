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

## Ownership boundaries

- **Public API:** custom-element tags, documented attributes, properties, methods and events, the six fruit identifiers, and the package export paths. Keep these compatible when modifying rendering or internal state.
- **Internal engine:** frame timing, gesture geometry, physics, sprite preparation and audio synthesis. Keep these out of consumer contracts so they can be profiled or replaced independently.
- **Form behavior:** input changes are reflected into accessible state and, for the form-associated controls, into `ElementInternals`. Client-side events are not authorization, and server submissions must still be validated by the host application.
- **Integration boundary:** browser registration is a side effect. In applications that render on a server, emit the custom-element markup first and load the component scripts only in the browser.

## Adding a control

Start with a distinct interaction that existing controls do not cover. Define its semantic role, keyboard behavior, form participation, disabled behavior and public events before designing the animation. Implement its authored source in `src/elements/`, add its registry and documentation metadata in `tools/spec.mjs`, and update its package exports and declarations. Rebuild rather than hand-editing generated bundles. Require isolated-script loading, root-package imports, deterministic docs and registry output, and browser tests for the new control before counting it as shipped.
