# Preserve Palette

Choose a draft recipe, then **Seal palette** to commit three labeled glaze colors and ratios. Browsing the native select does not replace the committed palette or the value a form submits. The HTML choices remain readable with system colors and without animation.

```html
<script defer src="./core.js"></script>
<script defer src="./preserve-palette.js"></script>
<pulpkit-preserve-palette name="recipe" value="orchard"></pulpkit-preserve-palette>
```

Try the [standalone form](https://brajesh31-dev.github.io/pulpkit-ui/preserve-palette/) or the [inline gallery card](https://brajesh31-dev.github.io/pulpkit-ui/gallery/#preserve-palette). The optional PulpKit core adds shared foley. The gallery depicts existing fruit artwork and a lightweight nectar accent. Audio uses the existing shared sound controls.

## API

- `value`: `orchard`, `citrus` or `garden`. Setting it programmatically updates both draft and committed state without events.
- `palette`: a fresh object containing the committed recipe label, three hex colors, and integer percentage amounts summing to 100.
- `name`, `value`, `label` and `disabled` are available in markup. A form reset restores its `value` attribute.
- `input` and `change` fire when a user seals a different selection. `pulpkit-seal` fires for every press of Seal palette, including an intentional reseal of the active recipe. All three events include the value, prior value, label, colors and percentages.

Original component code is [MIT](LICENSE). Gallery photos follow the repository’s existing asset notices.
