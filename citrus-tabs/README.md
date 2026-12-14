# Citrus Segment Tabs

Use Citrus Segment Tabs when one view from a small set should be visible at a time. The citrus segments sit on a porcelain rail; opening a panel can briefly move a sheen and a nectar trace across it. It is view navigation, not a form value or a substitute for a radio group.

The [standalone demo source](index.html) uses the optional shared [PulpKit core](../core.js) for foley. [The standalone component script](citrus-tabs.js) works without it. A source preview does not imply a stable GitHub or public npm release.

## Markup

~~~html
<script src="./citrus-tabs.js"></script>
<pulpkit-citrus-tabs label="Citrus press stages" active="rind">
  <section data-tab="rind" data-label="Rind">
    <h2>Rind preparation</h2>
    <p>Prepare the zest before pressing.</p>
  </section>
  <section data-tab="press" data-label="Press">
    <h2>Slow press</h2>
    <p>Press steadily and save the initial drops.</p>
  </section>
</pulpkit-citrus-tabs>
~~~

- Each direct child with `data-tab` is a panel. Use a unique nonblank key. `data-label` gives the tab its visible and accessible name; otherwise the key is used.
- `data-disabled` excludes a child from focus and activation. Without an eligible default, the first enabled panel opens. The component rebuilds its navigation if direct panels or their labels are changed.
- Assign `tabs.value` to an existing enabled key to select it without emitting events. A user activation fires `change` with `detail.value` and `detail.previousValue`.
- Use `label` to identify the tab set, especially if a page has more than one. Keep real headings and controls within the authored panel content.

## Keyboard and motion

Tab moves into the current tab. Left and Right move focus between enabled tabs and wrap; in RTL the movement is mirrored. Home and End move to the first and last available tab. Space or Enter opens the focused tab. Focus movement alone does not activate another panel. Tab can then leave the tab list for the visible panel and its controls. Reduced motion removes the panel reveal while preserving the selected marker. No state depends on motion, sound, timing, or color.
