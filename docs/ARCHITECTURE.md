# PulpKit UI architecture

PulpKit is a browser-native control library. Its original motion system gives each fruit a physical response to a gesture: a cut changes the fruit geometry, nectar follows the impact, and foley punctuates it. Controls still need to work with sound off, no GPU, or no animation.

## What owns what today

| Layer | Authored source | Delivery |
| --- | --- | --- |
| Shared optics, geometry, frame clock, synthesized sound and element base | [`core.js`](../core.js) | Embedded in the four generated engine bundles and copied to the agent skill |
| Chop toggle, Berry stepper, Burst pedestal and Swatch matrix | `src/elements/<id>.js` and the relevant WebP sprites under `art/` | [`tools/build.mjs`](../tools/build.mjs) composes the core, just the selected sprites, and one custom element into `<id>/<id>.js` |
| Harvest Window | [`harvest/harvest.js`](../harvest/harvest.js) | Authored standalone script with its own styles and two native ranges; it does not include the renderer or go through the four-control bundler |
| Component metadata and demos | [`tools/spec.mjs`](../tools/spec.mjs), [`tools/docs.mjs`](../tools/docs.mjs) | Generated references, demos, registry, and agent index; Harvest is included explicitly where needed |
| Aggregate browser API | [`pulpkit-ui.js`](../pulpkit-ui.js) and [`package.json`](../package.json) | The mainline aggregate imports five controls; subpath exports load individual controls |

The four-control metadata count describes the generated engine family, not the whole mainline catalog. Historical releases are described in the [roadmap](ROADMAP.md); do not backport a mainline inventory claim to an old tag.

## State and motion

An input updates the component's state; the accepted state drives its label, value, form contribution, and public events. The same change can kick off visual and audio feedback, but completing a cut, transition, or sound is not a precondition for updating usable state. Canceled gestures must not masquerade as committed changes.

The first original bundle to load initializes `window.PulpKit`; later bundles reuse that shared runtime. The shared clock coordinates rendering, but the engine controls can still allocate a canvas and a WebGL context per instance. The Canvas 2D fallback preserves the essential control and fruit response without the WebGL nectar shader. Load individual scripts when only one control is needed; do not build a radio group or a grid by mounting a WebGL control for every cell. In dense controls, keep the native inputs and use one shared visual stage if a canvas is justified.

The native Harvest path is a separate existing delivery path, not a second effects engine. It clamps the two endpoints, prevents crossing during interaction, and submits the ordered pair via `ElementInternals`. Its semantics are the same without audio or a GPU.

## Compatibility boundaries

- **Public:** existing element tags, documented attributes and properties, event names and payloads, form values, fruit identifiers, browser bundle URLs, package exports and declarations. Keep these stable through source moves.
- **Private:** shadow markup, timing constants, batching, geometry, sprites and renderer internals. New demos and tests should use public behavior unless they specifically exercise rendering.
- **Host responsibility:** load these browser registration scripts on the client, supply an accessible label, and validate submitted data on the server. Component state is not authorization.
- **Motion floor:** keyboard, touch, visible focus, disabled and reset behavior must work without the effect. For new controls, support reduced motion with immediate or nonmoving feedback; check that usable input survives cancellation and the rendering fallback.

## Adding a control without breaking distribution

1. Define what new task the control solves, its native semantic model and keyboard contract, and what state commits or rolls back on cancellation.
2. Reuse the porcelain, fruit/nectar art direction, and existing runtime where it supports the interaction. Build a lightweight native shell for multi-option inputs instead of adding a second motion engine.
3. Keep current paths working while introducing component-local authored sources. First teach the build to accept both locations without changing the emitted bytes, then migrate each input explicitly. Do not edit generated output as the source of truth.
4. Ship a standalone module or script, a focused demo, registry metadata, typed API and independently packable entry. Verify standalone loading, the aggregate entry, and install from an actual local archive before counting the control.
5. Review [development](DEVELOPMENT.md), [performance](PERFORMANCE.md), [API](API.md), [accessibility](ACCESSIBILITY.md), and [testing](TESTING.md). Follow the [release gates](ROADMAP.md) and keep one file per commit.
