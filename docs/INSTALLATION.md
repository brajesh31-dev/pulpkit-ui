# Installation

## Choose a channel

Use [v1.0.2 release archives](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.0.2) for immutable downloads. The [Pages gallery](https://brajesh31-dev.github.io/pulpkit-ui/) tracks main. The four standalone scripts have no runtime dependencies.

### Browser

~~~html
<script src="https://cdn.jsdelivr.net/gh/brajesh31-dev/pulpkit-ui@v1.0.2/toggle/toggle.js"></script>
<pulpkit-toggle label="Ambient mode" name="ambient"></pulpkit-toggle>
~~~

The release workflow byte-compared all four jsDelivr files with the tagged checkout. For a stricter network policy, vendor the browser ZIP and verify SHA256SUMS before use. Keep the embedded MIT notice.

### Local tarball

Download the unscoped archive from the release page, verify the checksum, then install from your consumer directory:

~~~sh
npm install ./pulpkit-ui-1.0.2.tgz
pnpm add ./pulpkit-ui-1.0.2.tgz
yarn add file:./pulpkit-ui-1.0.2.tgz
bun add ./pulpkit-ui-1.0.2.tgz
~~~

These are alternative commands, not a sequence. Local installations were tested in isolated consumers. Use Node 22+ for repository tooling. Import 'pulpkit-ui' for all elements or 'pulpkit-ui/toggle' for one, only on the client. The checkout and unscoped archive retain the private publication guard.

### Scoped GitHub Packages

Set `@brajesh31-dev:registry=https://npm.pkg.github.com/` in project .npmrc. Authenticate with an authorized GitHub package-read credential according to GitHub's npm registry instructions; configure the auth token via an environment variable, never source control. Run `npm install @brajesh31-dev/pulpkit-ui@1.0.2`. Use the scoped import name. Release CI verified remote integrity and authenticated installation. Anonymous installation is not asserted.

### shadcn

Use `npx shadcn@4.24.1 add https://brajesh31-dev.github.io/pulpkit-ui/r/toggle.json` in a configured consumer. Replace toggle with stepper, button or matrix. See [registry](REGISTRY.md).

## npmjs.com

No public unscoped npm version has been confirmed. UNPKG and esm.sh remain pending. Do not substitute unverified registry URLs.
