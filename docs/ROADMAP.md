# PulpKit UI engineering and release roadmap

This pass expands the original fruit-inspired control kit without replacing its tactile engine. Finish and verify this repository before starting another portfolio upgrade. Make one file change per commit; do not count a planned, generated-only, or demo-only control as a completed component.

## Verified starting point

- [v1.0.2](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.0.2) is the latest tagged release. It contains Chop toggle, Berry stepper, Burst pedestal, and Swatch matrix. Keep these names, behavior, and exports compatible.
- Harvest Window is a fifth control on [the live mainline gallery](https://brajesh31-dev.github.io/pulpkit-ui/harvest/), not an addition to the v1.0.2 archives. The five control names describe the starting scope, not five newly published packages.
- The initial audit found no open issues or pull requests on the audited mainline. Recheck both queues, Actions, and dependency/security findings at each relevant gate. See [release evidence](RELEASE-STATUS.md) for the historical verification.
- [CelRift UI](https://github.com/brajesh31-dev/CelRift-UI) is a quality and delivery reference, not a replacement runtime. Public npm publishing belongs to the maintainer; this roadmap does not authorize npm account access or publication.

## Finish gates in order

| Gate | Evidence required before proceeding |
| --- | --- |
| 1. Establish the baseline | Inventory live main, stable archives, five public contracts, package boundaries, existing docs and workflow coverage. Reconcile stale counts in docs. |
| 2. Build the reusable component path | Keep the same authored engine, rendering fallback, and optional foley. Make source ownership obvious in component folders. Keep existing subpaths and deterministic generator outputs; verify any source move preserves consumers. |
| 3. Finish the new control waves | Each new control has a different user job, an independently loadable entry, a demo, a documented contract, declarations where relevant, and repeatable browser tests. Finish each wave before starting another. |
| 4. Finish repository quality work | Add relevant architecture, API, accessibility, design, performance, contributor, security, and troubleshooting docs from the portfolio checklist. Keep tests and workflows specific to this repo. Do not add fictitious infrastructure, notices, or duplicate workflows. |
| 5. Verify and release | Exact final commit passes deterministic build, Chromium/Firefox/WebKit, keyboard/touch/fallback, pack/install, Pages, registry-file checks, issue/PR review and dependency checks. New GitHub tag and separate GitHub Packages are verified with immutable artifacts. No public npm publishing from this workstream. |

## First live gallery milestone

The next gallery milestone adds **15 distinct controls after Peel Radio Rail**, which is already a mainline gallery preview. This milestone is part of the 36-control roadmap, not a replacement for it. Do not count Harvest Window, Peel Radio Rail, a renamed control, a package-only entry, or an unreleased mockup toward the 15.

| Sequence | Controls | Different tasks to verify |
| --- | --- | --- |
| 1–5 · Selection | Citrus Segment Tabs, Orchard Combobox, Pectin Chip List, Zest Segmented Choice, Preserve Palette | Navigate panels; search and choose; add or remove tags; pick one persistent mode; select an accessible palette. |
| 6–11 · Numeric and form controls | Press Gauge, Nectar Ratio Mixer, Rind Threshold Band, Press Volume Dial, Batch Quantity Field, Orchard Rating | Read a measured value; adjust a two-part mix; set a bounded band; turn a continuous dial; enter an exact count; pick a discrete rating. |
| 12–15 · Feedback | Nectar Progress Column, Ferment Activity Signal, Press Status Lamp, Orchard Notification | Track known progress; indicate unknown waiting time; read a persistent state; acknowledge or dismiss a message. |

Each entry needs its own realistic interactive demo. Keep the porcelain stage, layered fruit art, and coherent gesture-to-feedback timing; reuse shared foley and the nectar engine where they serve the control. Use a lighter stage where the interaction does not warrant a canvas, with equivalent keyboard, touch, and reduced-motion behavior. The gallery should link to individual demos without creating a page full of active rendering contexts. Count a preview only after verifying the deployed route and its gallery link; stable release and package evidence remain separate.

## Component map

Target: **36 distinct controls** (five in the starting mainline and 31 candidates). Names below are working labels, not existing APIs. If a proposed control duplicates another in behavior, replace it with a useful missing pattern instead of counting a skin.

| Wave | New controls | Design and verification emphasis |
| --- | --- | --- |
| 1 · Selection | Peel Radio Rail, Citrus Segment Tabs, Orchard Combobox, Pectin Chip List, Zest Segmented Choice, Preserve Palette | Roving focus where appropriate; searchable/clearable selection, native change semantics, non-color cues. |
| 2 · Numeric and forms | Press Gauge, Nectar Ratio Mixer, Rind Threshold Band, Press Volume Dial, Batch Quantity Field, Orchard Rating | Accessible value text, bounds, keyboard increment and reset. Interval and threshold must differ from an existing single-value control. |
| 3 · State and feedback | Nectar Progress Column, Ferment Activity Signal, Press Status Lamp, Orchard Notification, Press Error Summary, Harvest Completion Meter | Indeterminate versus determinate behavior, polite status announcements, actionable field error links, and no motion needed to read state. |
| 4 · Disclosure and navigation | Peel Disclosure, Orchard Accordion, Orchard Breadcrumb, Preserve Pager, Crate List Navigator, Season Menu Button | Focus retention, announced expansion, optional keyboard shortcuts only where appropriate, and support for long labels. |
| 5 · Composition | Press Sort List, Batch Transfer List, Orchard Tag Editor, Crate Slot Picker, Cask Date Selector, Label Compare | Non-drag paths, meaningful cancel, keyboard selection parity, form reset, and isolated demos with realistic labels. |
| 6 · Action | Jar Seal Split Action | Native action/menu semantics, hold-free keyboard activation, and focus return. |

## The PulpKit boundary

- Keep the fruit/ceramic/nectar vocabulary, bundled original assets, and existing WebGL2 code where tactile feedback adds meaning. For text-heavy controls, use normal DOM for focus, text and semantics; draw the decorative layer through the established fallback path. Do not introduce an unrelated engine or force every control into Canvas.
- Treat position, velocity, lighting and optional Web Audio as feedback. The selected value, success state or error must still make sense without sound, without WebGL2, and with reduced motion.
- Require pointer cancellation, disabled-state behavior, programmatic changes, form reset where relevant, mount/unmount, and isolated script registration. For splash effects, verify bounded work and no permanent animation loop after settling.
- Keep standalone artifacts, typed package exports, classic-script loading, umbrella compatibility and one-control imports distinct. Test package contents and Pages install instructions instead of assuming a successful build proves those channels.
- Record the independent package identity and release evidence for each control. GitHub-backed CDN verification does not establish public npm availability. Use [architecture](ARCHITECTURE.md), [testing](TESTING.md), [accessibility](ACCESSIBILITY.md), and [distribution](DISTRIBUTION.md) as the current reference points.
