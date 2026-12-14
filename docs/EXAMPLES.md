# Examples

Serve the browser archive locally or load the pinned scripts using the [installation guide](INSTALLATION.md).

~~~html
<form>
  <pulpkit-toggle label="Ambient mode" name="ambient"></pulpkit-toggle>
  <pulpkit-stepper label="Intensity" name="intensity" value="2"></pulpkit-stepper>
  <pulpkit-matrix label="Palette" name="palette" value="bloodOrange,kiwi"></pulpkit-matrix>
  <button type="submit">Save settings</button>
  <button type="reset">Reset</button>
</form>
<pulpkit-button label="Confirm publish"></pulpkit-button>
~~~

Load the corresponding four scripts first. Use native submit/reset buttons for actual form operations; a decorative confirmation control must not bypass application validation or authorization. Attach event listeners according to each component's API reference. Keep keyboard access, a meaningful label and a muted alternative.
