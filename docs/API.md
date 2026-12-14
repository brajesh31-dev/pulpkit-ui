# API overview

The per-component guides are the source of exact attributes, methods, properties, events and values: [toggle](../toggle/README.md), [stepper](../stepper/README.md), [button](../button/README.md), [matrix](../matrix/README.md). TypeScript declarations are exported for each component and the root. The scripts register browser custom elements; do not import their runtime during server rendering.

Use the label attribute to communicate purpose. Toggle, stepper and matrix are form-associated. Set an initial value using the corresponding documented attribute or property; test reset and disabled state in the actual form. Do not depend on private shadow DOM or engine internals. The shared PulpKit.Sound.on flag controls audio across the page. See [examples](EXAMPLES.md).
