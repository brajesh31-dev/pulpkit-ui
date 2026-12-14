# Zest Segmented Choice

A three-position single-choice switch for a soft, bright or intense citrus press. A single porcelain shuttle moves under the selected fruit setting and settles with PulpKit’s original ceramic foley. It uses native radios, so keyboard, selection state, right-to-left direction and form submission do not depend on the effects.

```html
<script defer src="./core.js"></script>
<script defer src="./zest-choice.js"></script>
<pulpkit-zest-choice name="intensity" label="Zest intensity" value="bright" required></pulpkit-zest-choice>
```

Use Tab to focus the group and arrow keys to move between options; click or tap any segment directly. Reduced motion snaps the shuttle instead of running the settling animation. The shared core is optional and uses the existing PulpKit mute setting when present. The gallery visual uses original PulpKit artwork and nectar separately from the control.

`value` is one of `soft`, `bright`, `intense` or an empty string. Form reset restores the initial attribute; programmatic assignment is silent. User changes emit bubbling, composed `input` and `change` with `{value, previousValue}`. The host supports `disabled`, `required`, and native form association. It preserves the ordinary radio group behavior and reports validity through `checkValidity()` and `reportValidity()`.

Original component code is [MIT](LICENSE); repository asset notices govern artwork.
