# Accessibility

The toggle exposes switch semantics, the stepper a slider, the pedestal a button and the matrix a group. Mainline Harvest Window uses two native ranges; mainline Peel Radio Rail uses a native radio group. Their input does not depend on WebGL or foley. Use meaningful `label` attributes and preserve keyboard focus indications. The toggle accepts Space/Enter; the stepper accepts arrows, Home and End; the pedestal accepts Space/Enter; the matrix accepts arrows, Space/Enter and Escape. Provide an alternative native input for any workflow that cannot tolerate motion, audio or gesture barriers. Sound can be disabled globally with `PulpKit.Sound.on = false` after loading a component. Do not claim WCAG conformance: screen-reader testing, reduced motion, visual focus and assistive-technology behavior are still audit targets. Disabled-state semantics, disabled fieldsets and form reset now have regression coverage in the cross-browser suite; consult CI for results.

## Keyboard and forms

| Control | Keyboard interaction | Form behavior |
| --- | --- | --- |
| Chop Toggle | Space or Enter changes the switch state. | A checked, named toggle submits its `value` (default `on`). An unchecked one is absent. |
| Berry Stepper | Arrow keys adjust the current count; Home resets and End fills the rail. | A named stepper submits the count, including `0`. |
| Burst Pedestal | Space or Enter activates or resets the pedestal. | Listen for `confirm` or `reset`; this is not a native form submit button. |
| Swatch Matrix | Arrows move the current choice; Space or Enter toggles it; Escape resets. | A named matrix submits selected fruit identifiers as a comma-separated string. |
| Harvest Window (preview) | Tab between the two range inputs; use native arrow keys to change the focused endpoint. | A named control submits the ordered, comma-separated interval. |
| Peel Radio Rail (preview) | Tab into the group; arrows select another choice. Space selects the focused option; Home / End select the first or last enabled option. | A named, enabled rail submits the single selected value. No selection is omitted; a required empty rail is invalid. |
| Citrus Segment Tabs | Arrow keys move focus; Enter or Space activates; Home and End go to the edges. | Navigation only; no form value. |
| Orchard Combobox | Type to search; arrows browse; Enter commits; Escape closes without committing the highlighted option. | Named, enabled control submits the committed selection. Reset restores its declared value. |
| Pectin Chip List | Use the labeled checkboxes; Space toggles the focused option. | Use `FormData.getAll(name)` to read repeated selected values. Disabled options are omitted. |
| Zest Segmented Choice | Use native radio interaction: Tab to the group and arrows to change choice. | A named, enabled control submits the selected intensity. |
| Preserve Palette | Use the select and Seal palette button. | The committed recipe, not the browsed draft, is submitted. |

Keep a visible field label as well as the component's accessible `label`. Do not communicate required state solely through fruit color, sound, or animation. If the pedestal triggers a consequential operation, provide an explicit text label and handle authorization and validation in the application.

## Integrating accessible forms

- Put meaningful visible copy near the control and give it a clear accessible `label`. For paired values such as Harvest endpoints, the two labels need to distinguish what changes, not just reprise the field name.
- Keep native submit and reset buttons. Inspect the submitted form with `FormData` and distinguish absence, an empty field, and the number zero. These can mean different things in application validation.
- If a custom element is required, expose a nearby error message when the form is invalid and keep focus adjacent to or inside the field users can fix. A visual glow or sound is not a substitute for error text.
- Test disabled controls both directly and inside a disabled fieldset. Verify that disabling an option does not leave it in the keyboard route, that disabled fields do not submit, and that reset restores the declared defaults.
- Keep nonessential live announcements out of rapid interactions. Save a status announcement for a committed change or application result rather than queuing one for every gesture or animation frame.

## Motion, input, and contrast

| Check | What a tester should observe |
| --- | --- |
| Keyboard without pointer | A visible focus indicator stays attached to the current input. The user can tab past the control, choose a value, submit and reset. |
| Touch and scroll | The page can still be scrolled around a captured gesture surface at narrow widths. A release outside the interaction or a canceled gesture must not trigger an unrelated value or destructive action. |
| Reduced motion | Peel Radio Rail keeps the checked state and visible indicator without the peel animation. For the original engine controls, test the exact reduced-motion experience required by the host, or offer the native alternative. |
| No audio | State, selection, validation and results remain available as text, focus, or another non-audio cue. The shared mute option does not change input behavior. |
| Forced colors and zoom | A selected item remains distinguishable without pigment. Check focus at high zoom and narrow widths without clipped labels or horizontal scrolling. Verify forced colors in the actual browser rather than assuming a palette is preserved. |
| No GPU renderer | Engine-backed controls keep the basic action through their fallback. The native-first previews, including the five gallery additions, do not require WebGL to change state or accept input. |

## Evidence and limitations

The browser suite verifies observable state on supported automation engines, not every screen-reader or device combination. A new control should have test cases for keyboard operation, touch where relevant, disabled handling, form submission/reset, missing required values where applicable, and reduced motion. Record operating system, browser version, assistive technology and input method for manual results. Do not generalize from headless Chromium to all real devices or claim WCAG conformance without an applicable audit.

## Acceptance checks

- Tab through the page with the mouse untouched and check focus on light and dark surroundings.
- Exercise each control with its keyboard shortcuts and use a separate, native submit button to inspect the resulting form values.
- Check disabled fields, reset, a touch gesture that is canceled, and the same behavior with sound turned off.
- If embedding in a workflow that requires assistive technology or reduced-motion guarantees, test with the target technology and provide a native fallback until those guarantees are established.

See [testing](TESTING.md), [compatibility](COMPATIBILITY.md), and the [three-engine workflow](https://github.com/brajesh31-dev/pulpkit-ui/actions/workflows/cross-browser.yml).
