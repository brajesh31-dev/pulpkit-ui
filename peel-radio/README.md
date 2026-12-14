# Peel Radio Rail

A single-choice citrus rail for a flavor, appearance, or other mutually exclusive preference. It uses real radio inputs in an accessible group, a porcelain tray and layered rind artwork. The optional PulpKit core supplies foley without requiring a canvas, GPU, or audio for the control to work.

This is a development preview, not a public npm release. Open the [demo source](index.html) or serve the repository over HTTP and visit `/peel-radio/`. The standalone browser script is [`peel-radio.js`](peel-radio.js).

## Basic use

~~~html
<script src="./peel-radio.js"></script>
<form>
  <pulpkit-peel-radio name="flavor" label="Choose a citrus" value="yuzu" required></pulpkit-peel-radio>
  <button type="submit">Apply</button>
  <button type="reset">Reset</button>
</form>
~~~

Load the shared [`core.js`](../core.js) before this script only if you want shared foley. It obeys the same `PulpKit.Sound.on` setting as the other controls. No audio is required, and the control skips the peel animation when reduced motion is requested.

## Contract

| Item | Behavior |
| --- | --- |
| `options` property | An array of unique nonblank string values with labels, optional notes, `tone` (`yuzu`, `orange`, or `lime`) and an optional `disabled` flag. Assign a new array; the getter returns copies. |
| `value` attribute | The default value on initial load or form reset. Missing, unknown, or disabled defaults mean no selection. |
| `value` property | The current value or an empty string. Assigning a value updates the control silently without changing its reset default. |
| `label` attribute | The accessible name of the group; the fallback is “Choose a citrus”. |
| `disabled` / `required` | Disabled fields do not submit. An enabled required field with no selection is invalid. Disabled ancestor fieldsets apply normally. |
| `name` | The form key. No selection means no entry in form data. |
| `input` / `change` | User selection emits each event once with `detail.value` and `detail.previousValue`. Property updates and reset do not emit them. |

~~~js
const rail = document.querySelector('pulpkit-peel-radio');
rail.options = [
  { value: 'mild', label: 'Mild', note: 'Soft citrus', tone: 'yuzu' },
  { value: 'sharp', label: 'Sharp', note: 'Bright and tart', tone: 'lime' },
];
rail.value = 'mild';
rail.addEventListener('change', ({ detail }) => console.log(detail.value));
~~~

Tab enters the radio group. Arrow keys use native radio navigation; Home and End select the first and last available choices. Space selects the focused input. A disabled choice is not selectable. For a large or searchable choice set, use a select or combobox instead. For backend state, validate the submitted value against the application's allowed choices.
