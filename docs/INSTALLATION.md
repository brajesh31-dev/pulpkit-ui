# Installation

## Development preview

Serve the checkout with `python3 -m http.server 8000`, or open the [Pages gallery](https://brajesh31-dev.github.io/pulpkit-ui/). Each component is a self-contained classic script. Copy the script and retain its license notice.

```html
<script src="./toggle/toggle.js"></script>
<pulpkit-toggle label="Ambient mode" name="ambient"></pulpkit-toggle>
```

## Local npm candidate

Use Node 22 or newer. From the checkout, run `npm test`, then `npm pack`. Install the resulting archive with `npm install ./pulpkit-ui-0.1.0.tgz` from a consumer project. The manifest is private; the archive is a local candidate, not a published version.

In a browser-only entry point, `import 'pulpkit-ui'` registers all four components. Import `pulpkit-ui/toggle` (or stepper, button, matrix) to register only one. Runtime files depend on browser globals and must not run during server-side rendering. Use a client-only dynamic import or framework-specific client lifecycle hook. Type-only imports can be used without executing the runtime.

## Hosted registry

Once the Pages workflow is successful, consume individual JSON items from the preview's `r/` directory. The registry includes the standalone file and MIT license. Installer compatibility must be verified with a real shadcn consumer before claiming stable registry support.

Public npm, GitHub Packages and versioned CDN commands are intentionally not advertised as working until verified.
