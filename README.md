<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/hero-light.svg" />
  <img src="docs/assets/hero-light.svg" width="100%" alt="PulpKit UI — fruit-inspired web components by Brajesh Kumar" />
</picture>

[![Release](https://img.shields.io/github/v/release/brajesh31-dev/pulpkit-ui?style=flat-square&color=bd633d)](https://github.com/brajesh31-dev/pulpkit-ui/releases) [![CI](https://github.com/brajesh31-dev/pulpkit-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/brajesh31-dev/pulpkit-ui/actions/workflows/ci.yml) [![License](https://img.shields.io/github/license/brajesh31-dev/pulpkit-ui?style=flat-square)](LICENSE) [![Cross-browser](https://github.com/brajesh31-dev/pulpkit-ui/actions/workflows/cross-browser.yml/badge.svg)](https://github.com/brajesh31-dev/pulpkit-ui/actions/workflows/cross-browser.yml)

**A tactile, fruit-inspired UI library for the open web.**

[Live gallery](https://brajesh31-dev.github.io/pulpkit-ui/) · [Quick start](#quick-start) · [Documentation](docs/) · [Releases](https://github.com/brajesh31-dev/pulpkit-ui/releases) · [GitHub Packages](https://github.com/users/brajesh31-dev/packages/npm/package/pulpkit-ui)

</div>

# PulpKit UI

Created and maintained by [Brajesh Kumar](https://github.com/brajesh31-dev). Five independent browser-native custom elements combine porcelain-inspired surfaces, fruit sprites, physical gestures, GPU nectar and synthesized audio. No runtime framework or third-party runtime dependency is required.

![The four controls included in the v1.0.2 release](gallery/title.jpg)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/navigation-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/navigation-light.svg" />
  <img src="docs/assets/navigation-light.svg" width="100%" alt="Explore, install, build and release" />
</picture>

## Contents

[Components](#component-collection) · [Physics](#design-and-physics) · [Installation](#quick-start) · [Distribution](#distribution-matrix) · [API](#component-api) · [Architecture](#architecture) · [Accessibility](#accessibility-and-compatibility) · [Documentation](#documentation-hub) · [Development](#development-and-verification) · [Security](#security-and-maintenance) · [Author](#author-and-license)

## Component collection

| | element | what it does |
|---|---|---|
| [Chop toggle](toggle/) | `<pulpkit-toggle>` | A binary switch cycling Blood Orange, Golden Yuzu, Fuzzy Kiwi and Watermelon. Swipe to cleave along your exact blade angle and flip the switch; click or press Space / Enter too. |
| [Berry stepper](stepper/) | `<pulpkit-stepper>` | Five crimson strawberries in sculpted concave dimples (`0`–`5`). Sweep across one to five berries in a single stroke, tap a dimple to toggle it, or step with Arrow keys. |
| [Burst pedestal](button/) | `<pulpkit-button>` | A Black Mission Fig confirm pedestal. Press and hold for 0.66 seconds as the wine-plum rim fills 360° until it bursts and lights `✓`, or slash across it. |
| [Swatch matrix](matrix/) | `<pulpkit-matrix>` | A 3×2 multi-select palette of all six fruits. Sweep across any combination to blend translucent nectar pigments on the porcelain; tap any cleaved well to deselect it. |
| [Harvest Window](https://brajesh31-dev.github.io/pulpkit-ui/harvest/) · [Source and API](harvest/) | `<pulpkit-harvest>` | An inclusive range with separate native lower and upper sliders and form submission. |

## Design and physics

Each piece sits on a warm matte-alabaster porcelain stage (`#F1EAE0`) lit from the upper left. The whole and cross-section fruits are macro photographs cut cleanly onto transparency; when cleaved, the two halves render as true off-center 3D spherical caps split along your exact swipe chord and angle, separating with mass-proportional velocity and spin.

The juice is simulated and shaded on the GPU in WebGL2 (`PulpKitFluidGL`): Beer-Lambert exponential absorption makes thin pooling edges luminous and translucent while deep syrup cores stay rich and glossy, with separate material optical rules for spreading floor pools (`beadness = 0`) and surface-tension micro-beads (`beadness = 1`).

- **Downward or horizontal swipes** cleave the fruit and let the solid halves fall naturally off the bottom edge without vanishing early.
- **Upward swipes** launch only the swiped fruit cleanly upward into upper-frame hang-time — keep your finger down across multiple floating halves and recursively dice them into quarters and eighths for **Double, Triple, Quad, Penta and Hexa COMBO!** scores.
- **Synthesized foley** plays through Web Audio after your first gesture: razor-air whisper, fibrous rind snap, wet viscous splash, ceramic settle clicks and ascending combo harmonics.


## Quick start

**Latest stable: [v1.0.2](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.0.2).** This update fixes canceled gestures committing an input and restricts the optional capture helper to documented actions. Public npm is not yet published; the release tarball, GitHub Packages and GitHub-backed CDN are separate install paths.

**Harvest Window is a live preview from `main`.** [Try the standalone demo](https://brajesh31-dev.github.io/pulpkit-ui/harvest/) or [inspect the shadcn registry entry](https://brajesh31-dev.github.io/pulpkit-ui/r/harvest.json). It is not included in the v1.0.2 archives, npm-format package, or version-pinned CDN scripts. Use the checked-in [integration example](harvest/) if you need to evaluate it now.

Load a version-pinned standalone script in an HTML page. Use an HTTP server, not a file URL, for local testing.

~~~html
<script src="https://cdn.jsdelivr.net/gh/brajesh31-dev/pulpkit-ui@v1.0.2/toggle/toggle.js"></script>
<pulpkit-toggle label="Ambient mode" name="ambient"></pulpkit-toggle>
~~~

For a local package, download the [v1.0.2 tarball](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.0.2), then run `npm install ./pulpkit-ui-1.0.2.tgz`. In a browser-only entry point use `import 'pulpkit-ui/toggle'` or `import 'pulpkit-ui'` for all four components. SSR applications must defer runtime imports to the client.

### GitHub Packages

Configure the scoped registry in your project's `.npmrc`:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com/
~~~

Authenticate using a GitHub-authorized package-reading credential in your local environment; never commit a token. Then install:

~~~sh
npm install @brajesh31-dev/pulpkit-ui@1.0.2
~~~

Import `@brajesh31-dev/pulpkit-ui/toggle` on the client. See [installation](docs/INSTALLATION.md) for alternatives and package manager commands.

### shadcn registry

~~~sh
npx shadcn@4.24.1 add https://brajesh31-dev.github.io/pulpkit-ui/r/toggle.json
~~~

Replace toggle with stepper, button or matrix. The CLI installs the script and MIT license under `public/pulpkit-ui/`. Serve that directory from your application.

## Distribution matrix

| Channel | Status | Location |
|---|---|---|
| GitHub Pages | Live development gallery | [Open](https://brajesh31-dev.github.io/pulpkit-ui/) |
| GitHub Release | v1.0.2 | [Archives and checksums](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.0.2) |
| GitHub Packages | Authenticated install verified | [Scoped package](https://github.com/users/brajesh31-dev/packages/npm/package/pulpkit-ui) |
| jsDelivr GitHub CDN | All four v1.0.2 scripts byte-verified | [Delivery guide](docs/DISTRIBUTION.md) |
| shadcn | Four CLI installs tested | [Registry](docs/REGISTRY.md) |
| npm / pnpm / Yarn / Bun | Local tarball tested | [Install guide](docs/INSTALLATION.md) |
| npmjs.com | First publication pending | [Release status](docs/RELEASE-STATUS.md) |
| UNPKG / esm.sh | Pending npm publication | [Distribution](docs/DISTRIBUTION.md) |

## Component API

| Element | Native semantics | Main interaction | API and demo |
|---|---|---|---|
| `pulpkit-toggle` | Switch | Swipe, click, keyboard | [API](toggle/README.md) · [Demo](https://brajesh31-dev.github.io/pulpkit-ui/toggle/) |
| `pulpkit-stepper` | Slider | Sweep, arrows | [API](stepper/README.md) · [Demo](https://brajesh31-dev.github.io/pulpkit-ui/stepper/) |
| `pulpkit-button` | Button | Hold, slash, keyboard | [API](button/README.md) · [Demo](https://brajesh31-dev.github.io/pulpkit-ui/button/) |
| `pulpkit-matrix` | Group | Sweep, multi-select | [API](matrix/README.md) · [Demo](https://brajesh31-dev.github.io/pulpkit-ui/matrix/) |

Toggle, stepper and matrix participate in forms. Use the component references for exact attributes, events and properties. Set `PulpKit.Sound.on = false` after a component loads to mute the shared audio system.

## Architecture

~~~text
src/elements/    Component-specific input and behavior
core.js          Shared rendering, physics, clock, audio
art/             Transparent fruit sprites
 tools/          Deterministic build, registry, tests and release
 toggle/         Standalone switch + API + demo
 stepper/        Standalone slider + API + demo
 button/         Standalone confirmation control + API + demo
 matrix/         Standalone palette + API + demo
 harvest/        Standalone range demo on main; not in v1.0.2
 gallery/        Interactive collection
 docs/           Engineering and integration documentation
 skills/         Agent workflow, starter and core
~~~

Source changes flow through the generator into self-contained browser bundles. All components share the first loaded `window.PulpKit` engine. See [architecture](docs/ARCHITECTURE.md) and [making-of](making-of/).

## Accessibility and compatibility

Keyboard interactions, form reset, disabled fieldsets and pre-mount values have automated coverage. The three-engine smoke matrix covers Chromium, Firefox and WebKit; see the [release checks](https://github.com/brajesh31-dev/pulpkit-ui/actions/runs/49189719920) for v1.0.2. WebGL2 provides richer nectar optics; the 2D fallback preserves controls when the GPU path is unavailable. Screen-reader compatibility, real-device Safari, reduced-motion parity and formal WCAG conformance are not certified. Provide native alternatives where interaction or motion creates barriers. See [accessibility](docs/ACCESSIBILITY.md), [compatibility](docs/COMPATIBILITY.md) and [limitations](docs/LIMITATIONS.md).

## Documentation hub

| Start here | Build and integrate | Maintain and release |
|---|---|---|
| [Documentation index](docs/README.md) | [Integration](docs/INTEGRATION.md) | [Security policy](SECURITY.md) |
| [Installation](docs/INSTALLATION.md) | [Architecture](docs/ARCHITECTURE.md) | [Contributing](CONTRIBUTING.md) |
| [Examples](docs/EXAMPLES.md) | [Performance](docs/PERFORMANCE.md) | [Testing](docs/TESTING.md) |
| [Troubleshooting](docs/TROUBLESHOOTING.md) | [API overview](docs/API.md) | [Release process](docs/RELEASE-PROCESS.md) |
| [FAQ](docs/FAQ.md) | [Registry](docs/REGISTRY.md) | [Roadmap](docs/ROADMAP.md) |
| [Agent guide](llms.txt) | [Distribution](docs/DISTRIBUTION.md) | [Release status](docs/RELEASE-STATUS.md) |

## Development and verification

~~~sh
git clone https://github.com/brajesh31-dev/pulpkit-ui.git
cd pulpkit-ui
npm run build
npm test
npm run check:package
python3 -m http.server 8000
~~~

Edit `core.js`, `src/elements/` and `tools/spec.mjs`, not generated bundles or generated API docs. See [developer guide](docs/DEVELOPMENT.md) for the browser and distribution checks. The [Actions dashboard](https://github.com/brajesh31-dev/pulpkit-ui/actions) is the source of current check status.

## Coding agents

Use [llms.txt](llms.txt) and [the included skill](skills/pulpkit-ui/SKILL.md) for API and implementation context. The skill includes a starter HTML file and rendering inspection tooling. Review any agent-generated changes using the same test gates as human contributions.

## Security and maintenance

Report vulnerabilities through the [security policy](SECURITY.md). See [security engineering](docs/SECURITY-ENGINEERING.md), [support](SUPPORT.md), [code of conduct](CODE_OF_CONDUCT.md), [changelog](CHANGELOG.md) and [governance](GOVERNANCE.md). A passing scan is evidence for that scope, not proof of zero vulnerabilities.

## Author and license

**Brajesh Kumar** · [Portfolio](https://brajesh31.com) · [GitHub](https://github.com/brajesh31-dev) · [LinkedIn](https://www.linkedin.com/in/brajesh31/) · [Citation](CITATION.cff)

Copyright (c) 2026 Brajesh Kumar. Distributed under the [MIT License](LICENSE); retain the license notice when redistributing.

### Integrating without a framework

Start with a per-control import when you only need one component. Use the [API reference](docs/API.md) to choose properties and events, the [accessibility guide](docs/ACCESSIBILITY.md) to design a keyboard and form flow, and the [compatibility guide](docs/COMPATIBILITY.md) before loading it in an SSR application. A GitHub Release, a GitHub Packages version, and a public npm entry are independent. Check [release status](docs/RELEASE-STATUS.md) for proof of each channel rather than treating a badge or build artifact as publication.
