# Orchard Combobox

Orchard Combobox is PulpKit’s searchable single-choice fruit field. It uses a native text input inside a form-associated custom element, with a separate listbox for matches. Searching does not change the form value; a fruit is committed only when the user picks it.

## Try it

Use the [interactive gallery card](https://brajesh31-dev.github.io/pulpkit-ui/gallery/#orchard-combobox) to search, select and reset. The [standalone example](https://brajesh31-dev.github.io/pulpkit-ui/orchard-combobox/) also shows validation and native form submission.

To self-host, copy `orchard-combobox.js` and load it before or after the markup. The optional PulpKit core enables the shared foley; the field works without it.

```html
<script defer src="./core.js"></script>
<script defer src="./orchard-combobox.js"></script>

<form>
  <pulpkit-orchard-combobox
    name="fruit"
    label="Choose an orchard fruit"
    placeholder="Try citrus, green, or fig"
    required
  ></pulpkit-orchard-combobox>
  <button type="submit">Confirm fruit</button>
  <button type="reset">Reset</button>
</form>
```

In the example above, typing “citrus” looks through labels, tasting notes and aliases. Selecting Golden Yuzu submits `fruit=yuzu`. Typing without choosing never submits arbitrary search text.

## Interaction and accessibility

| Input | Result |
| --- | --- |
| Type in the field | Filter the list; matching ignores case and diacritics. |
| Arrow Up / Arrow Down | Open and move through suggestions without committing them. Disabled options cannot be picked. |
| Enter | Commit the highlighted suggestion. |
| Escape | Close the list and restore the last confirmed label. |
| Clear selected fruit | Remove the selected value and update the form. |
| Form reset | Restore the initial `value` attribute, including an empty default. |

The text field remains focused during keyboard navigation and points to the current option through `aria-activedescendant`. Search results are announced without making animation or color necessary to understand the current value. The gallery’s original artwork is decorative. The component suppresses motion when the system requests reduced motion and keeps the shared audio toggle independent of that setting.

## Customize the orchard

```js
await customElements.whenDefined('pulpkit-orchard-combobox');
const field = document.querySelector('pulpkit-orchard-combobox');
field.options = [
  { value: 'yuzu', label: 'Golden Yuzu', aliases: ['citrus'], note: 'Fragrant rind' },
  { value: 'fig', label: 'Black Mission Fig', note: 'Deep purple' },
  { value: 'kiwi', label: 'Fuzzy Kiwi', disabled: true },
];
field.addEventListener('change', event => {
  const { value, previousValue } = event.detail;
  console.log({ value, previousValue });
});
```

Option values must be unique non-empty strings. Labels are plain text, not HTML. `value`, `label`, `placeholder`, `required`, `disabled`, and the native form submission `name` can be set in markup. The `value` property reads or sets the confirmed choice. A user commitment or clear emits bubbling, composed `input` and `change` events with `{ value, previousValue }`; a programmatic assignment or form reset does not emit them.

## License

Original component code is MIT, with copyright and notices in [LICENSE](LICENSE). The preview uses existing PulpKit artwork; use the root repository’s asset notices rather than inferring artwork rights from the component’s code license.
