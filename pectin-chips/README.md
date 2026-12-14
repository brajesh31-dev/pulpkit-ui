# Pectin Chip List

Pectin Chip List is a multi-select tray for small sets of options. Each fruit chip is backed by a real checkbox. A chip seats with a short glaze squash when selected and lifts again when cleared. Color and motion are decorative: checkmarks and the live count show the selected state.

## Install

Copy the component file to your project and load it with a deferred script. The optional shared PulpKit core provides the kit’s original foley. The component still works without the core, and never requires WebGL for selection or form submission.

```html
<script defer src="./core.js"></script>
<script defer src="./pectin-chips.js"></script>

<form>
  <pulpkit-pectin-chips name="fruit" label="Fruits for the batch" value="yuzu" required></pulpkit-pectin-chips>
  <button type="submit">Confirm batch</button>
  <button type="reset">Reset</button>
</form>
```

Try the [standalone form](https://brajesh31-dev.github.io/pulpkit-ui/pectin-chips/) or use the [gallery card](https://brajesh31-dev.github.io/pulpkit-ui/gallery/#pectin-chips).

## Keyboard, touch and forms

- Tab and Shift+Tab visit enabled checkboxes in order. Space changes only the focused checkbox. Labels are clickable and touch targets wrap on small screens.
- Form submission emits one entry per selected and enabled option under the host’s `name`. For instance, selecting yuzu and fig yields `new FormData(form).getAll('fruit')` equal to `['yuzu','fig']` in option order.
- Mark the tray `required` to require at least one selection. A disabled component or disabled ancestor fieldset suppresses input and submission. Reset restores the comma-separated `value` attribute.
- The live count is distinct from the checked state. The component preserves native focus, respects reduced motion and forced colors, and uses PulpKit’s shared mute setting.

## API

`selected` reads or sets an array of option values. The setter normalizes choices to option order, drops unavailable values, and does not emit a user input event. `options` accepts objects with a unique nonempty `value` (no commas), a text `label`, an optional six-digit hex `tone`, and optional `disabled`. Use `checkValidity()` and `reportValidity()` as with a native form control.

The component emits one bubbling, composed `input` and one `change` for each user edit. Both carry `{ selected, previousSelected, value, checked }`, where `value` is the option that changed. Reset and programmatic changes are silent.

## License

Original code is MIT. See [LICENSE](LICENSE). PulpKit fruit imagery used in the gallery is governed by the repository’s separate asset notices.
