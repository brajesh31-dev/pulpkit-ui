# PulpKit flows and diagrams

These diagrams describe the current mainline architecture. The four engine-backed controls and the native Harvest Window share a delivery catalog, not the same renderer. A generated component bundle is a loadable browser script; it is not, on its own, a published package.

## What happens when a visitor moves a control?

```mermaid
flowchart TD
    A["Pointer, touch, or keyboard input"] --> B["Resolve action in the component"]
    B --> C{"Action accepted?"}
    C -->|No| D["Do not commit a value"]
    C -->|Yes| E["Update the control state"]
    E --> F["Reflect accessible state, form value, and events as documented"]
    E --> G{"Engine-backed control?"}
    G -->|Yes| H["Request effects from the shared PulpKit runtime"]
    G -->|No| I["Native Harvest ranges and their output reflect the interval"]
    H --> J{"WebGL2 available?"}
    J -->|Yes| K["Render GPU nectar and fruit"]
    J -->|No| L["Render the Canvas 2D fallback"]
    H --> M{"Audio unlocked and enabled?"}
    M -->|Yes| N["Play optional synthesized foley"]
    M -->|No| O["Remain silent"]
```

The state and the optional effects are separate. A pointer cancellation must not become a successful input just because a cut was drawn. Sound must not be the only feedback. Harvest Window uses two native ranges, so it does not load the optics or sound runtime.

## From authored sources to a standalone script

```mermaid
flowchart LR
    A["Component element.js"] --> E["tools/build.mjs"]
    B["Shared core.js"] --> E
    C["Selected WebP sprites"] --> E
    D["tools/spec.mjs"] --> E
    D --> F["tools/docs.mjs"]
    E --> G["One standalone browser bundle per engine control"]
    E --> H["Skill core copy"]
    F --> I["Component guides, demos, registry, and agent index"]
    J["Authored harvest/harvest.js"] --> K["Native standalone control"]
    G --> L["Aggregate, subpaths, and registry delivery"]
    K --> L
```

During migration the generator checks the component directory first and can read the legacy source path if the new input is absent. Harvest is authored directly and included separately. The aggregate browser entry registers multiple components; the standalone script is appropriate when only one is needed.

## From change to verified distribution

```mermaid
flowchart TD
    A["Locally verified change"] --> B["Commit one file and confirm it on GitHub"]
    B --> C["Run deterministic build, package, and browser gates"]
    B --> D["Run repository audit and security checks"]
    B --> E["Deploy and verify the mainline Pages preview"]
    C --> F{"Required results green for the same final SHA?"}
    D --> F
    E --> F
    F -->|No| G["Fix findings and rerun on the new candidate"]
    G --> C
    F -->|Yes| H["Verify compatibility, resolved issues and PRs, and release authorization"]
    H --> I["Tag and verify immutable GitHub Release assets"]
    H --> J["Publish and verify the separate GitHub Packages version if applicable"]
    H --> K["Public npm handled independently by the maintainer"]
```

Pages can be live without a new stable release. A local tarball can install without being published. Check the version on each channel and keep old tags intact. The [release process](RELEASE-PROCESS.md), [test strategy](TESTING.md), and [architecture guide](ARCHITECTURE.md) describe the evidence behind the arrows.
