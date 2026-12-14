# Integrating PulpKit gallery controls

The central [gallery](../gallery/index.html) uses actual custom elements, not screenshots of their standalone demos. Integrations can load the component alone; the artwork and shared effects demonstrated in the gallery do not change the data contract.

## Choose the right event

| Example | Live input | Committed result |
| --- | --- | --- |
| Citrus Segment Tabs | Arrow keys move focus between enabled tabs | `change` when the user activates a different panel |
| Orchard Combobox | Typing narrows the native suggestion list | `change` after a user selects or clears an option |
| Pectin Chip List | A native checkbox toggles one fruit | `change` includes the full selected value list |
| Zest Segmented Choice | The native radio group changes one setting | `change` reports the new preset and its previous value |
| Preserve Palette | Choosing a draft recipe does not change the committed palette | `change` for a changed recipe; `pulpkit-seal` includes intentional reseals |

Consult the individual component README for property types, reset defaults, and which form fields it submits. Programmatic assignment is silent unless the particular component contract states otherwise.

## Own the form, not the renderer

A form-associated component is usable without fruit artwork or sound. Test keyboard selection, accessible names and number units, disabled state, native form submission, and reset before adding custom visuals. Use real input events for authoring a draft preview and committed events for work that changes stored values.

The optional shared PulpKit core enables foley subject to the existing mute preference. The five new gallery cards use a short, CSS-only liquid accent after a commit, avoiding GPU-scene initialization for these interactions. The original four still use their existing graphics. No application should depend on a scene finishing before it records a value. Reduced-motion and forced-color users still receive value text, committed status and keyboard focus.

## Verify a release

1. Exercise a new control in both the gallery and its standalone demo on a phone-sized and desktop viewport.
2. Verify the archive’s supported export and install the archive offline with no ancestor package dependencies.
3. Check the exact Pages commit and each public route after deployment. Record versioned registry publication separately from the development gallery.
4. Before claiming that a release is ready, inspect the exact-head quality gates and preserve every prior published release.
