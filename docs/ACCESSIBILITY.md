# Accessibility

The toggle exposes switch semantics, the stepper a slider, the pedestal a button and the matrix a group. Use meaningful `label` attributes and preserve keyboard focus indications. The toggle accepts Space/Enter; the stepper accepts arrows, Home and End; the pedestal accepts Space/Enter; the matrix accepts arrows, Space/Enter and Escape. Provide an alternative native input for any workflow that cannot tolerate motion, audio or gesture barriers. Sound can be disabled globally with `PulpKit.Sound.on = false` after loading a component. Do not claim WCAG conformance: screen-reader testing, reduced motion, visual focus and assistive-technology behavior are still audit targets. Disabled-state semantics, disabled fieldsets and form reset now have regression coverage in the cross-browser suite; consult CI for results.

## Keyboard and forms

| Control | Keyboard interaction | Form behavior |
| --- | --- | --- |
| Chop Toggle | Space or Enter changes the switch state. | A checked, named toggle submits its `value` (default `on`). An unchecked one is absent. |
| Berry Stepper | Arrow keys adjust the current count; Home resets and End fills the rail. | A named stepper submits the count, including `0`. |
| Burst Pedestal | Space or Enter activates or resets the pedestal. | Listen for `confirm` or `reset`; this is not a native form submit button. |
| Swatch Matrix | Arrows move the current choice; Space or Enter toggles it; Escape resets. | A named matrix submits selected fruit identifiers as a comma-separated string. |

Keep a visible field label as well as the component's accessible `label`. Do not communicate required state solely through fruit color, sound, or animation. If the pedestal triggers a consequential operation, provide an explicit text label and handle authorization and validation in the application.

## Acceptance checks

- Tab through the page with the mouse untouched and check focus on light and dark surroundings.
- Exercise each control with its keyboard shortcuts and use a separate, native submit button to inspect the resulting form values.
- Check disabled fields, reset, a touch gesture that is canceled, and the same behavior with sound turned off.
- If embedding in a workflow that requires assistive technology or reduced-motion guarantees, test with the target technology and provide a native fallback until those guarantees are established.

See [testing](TESTING.md), [compatibility](COMPATIBILITY.md), and the [three-engine workflow](https://github.com/brajesh31-dev/pulpkit-ui/actions/workflows/cross-browser.yml).
