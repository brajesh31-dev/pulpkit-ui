# ADR 0001: Keep standalone controls independent of gallery effects

**Status:** Accepted for the five-control gallery milestone. Publication is recorded separately.

## Context

The gallery has to demonstrate each control in place. An installer or standalone demo must still work without the gallery, fruit imagery, WebGL or audio. Publishing cards independently while the gallery is under construction also exposes partial navigation and stale assets.

## Decision

- Each control owns its supported state, native inputs, accessible name, event semantics and form behavior. A standalone HTML demo exercises the same custom element the gallery mounts. Neither control nor gallery replaces native semantics with decorative DOM.
- The gallery owns the porcelain card, original fruit artwork, phase/status display, reset shortcut, copy controls and optional visual accent. Effects receive the committed state or a documented transient input event. They never return a state change to the control.
- Each scoped component archive contains its loader, types, README, license and manifest. The loader can read the existing shared core when present but must not require the gallery or import another component archive. If audio or WebGL is unavailable, the input and its outcomes remain readable.
- New decorative motion responds to reduced-motion preferences. Forced colors retain native focus and text. Short-lived liquid contact effects on the five new gallery cards use a small number of CSS-animated drops and are removed on reset, interruption, or timeout. The original four are unchanged. For long-running gauges or activity states, independent indicators remain valid without continuous visual work.
- Publishing all outstanding cards uses one coordinated fast-forward of the default branch with one file changed per commit. A verified staged card is not a deployed card. Historic release tags are not replaced.

## Consequences

Adding a control normally changes its package folder, the single shared gallery HTML file, Pages staging rules and browser verification. This does not justify copying a new renderer into each control. Keeping committed state independent permits plain-JavaScript integrations and exact offline package installation tests.

The acceptance tests cover a control’s ordinary behavior and the gallery presentation separately. A missing animation does not mean a form submission failed, and an attractive gallery still does not prove the independent package works.
