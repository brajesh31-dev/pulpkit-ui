# Harvest Window

Select an inclusive interval using two independent native sliders. No canvas, audio, framework, or external assets are required. Use Tab to focus each endpoint and native slider keys to change it. The control prevents the endpoints from crossing.

```html
<script src="./harvest.js"></script>
<pulpkit-harvest name="ripeness" label="Ripeness range" min="0" max="100" start="25" end="75"></pulpkit-harvest>
```

The value property accepts and returns a two-number array. Inputs are rounded to integers, ordered, and constrained to the declared bounds. Listen for `input` and `change`; the event detail contains a snapshot in `value`. A named control submits comma-separated endpoints and returns to its declared defaults on form reset. Disabled controls do not submit. Import the registered browser script on the client, not during SSR.
