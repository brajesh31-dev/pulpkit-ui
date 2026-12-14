# Installation

## Choose a channel

For the original four controls, use the [v1.1.0 release archives](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.1.0) for immutable downloads. The [Pages gallery](https://brajesh31-dev.github.io/pulpkit-ui/gallery/) follows Pages deployments from main. The four standalone scripts have no runtime dependencies.

### The five gallery additions

Use the [component guides](README.md#component-references) to choose the exact script and element name. To evaluate one without a package installation, copy the script from the chosen checkout or versioned archive, keep the applicable notices, and serve it over HTTP(S). For example:

~~~html
<script defer src="./pectin-chips.js"></script>
<form>
  <pulpkit-pectin-chips name="fruit" label="Fruits for the batch" value="yuzu"></pulpkit-pectin-chips>
  <button type="submit">Save</button>
</form>
~~~

When shared foley is wanted, load that revision’s `core.js` before the component script and keep the sound preference under user control. Never treat the mainline gallery URL as a version pin. A prepared component archive, a live demo, a tag, and a verified registry listing are distinct. See [Release status](RELEASE-STATUS.md) for publication evidence.

### Browser: original controls

~~~html
<script src="https://cdn.jsdelivr.net/gh/brajesh31-dev/pulpkit-ui@v1.1.0/toggle/toggle.js"></script>
<pulpkit-toggle label="Ambient mode" name="ambient"></pulpkit-toggle>
~~~

The original control files were preserved in v1.1.0. The five new components were byte-compared against the tagged source on jsDelivr. For a stricter network policy, vendor the corresponding files from the versioned archive and verify SHA256SUMS before use. Keep the embedded MIT notice.

### Local tarball

Download the unscoped archive from the release page, verify the checksum, then install from your consumer directory:

~~~sh
npm install ./pulpkit-ui-1.1.0.tgz
pnpm add ./pulpkit-ui-1.1.0.tgz
yarn add file:./pulpkit-ui-1.1.0.tgz
bun add ./pulpkit-ui-1.1.0.tgz
~~~

These are alternative commands, not a sequence. Local installations were tested in isolated consumers. Use Node 22+ for repository tooling. Import 'pulpkit-ui' for all elements or 'pulpkit-ui/toggle' for one, only on the client. The checkout and unscoped archive retain the private publication guard.

### Scoped GitHub Packages

Set `@brajesh31-dev:registry=https://npm.pkg.github.com/` in project .npmrc. Authenticate with an authorized GitHub package-read credential according to GitHub's npm registry instructions; configure the auth token via an environment variable, never source control. Run `npm install @brajesh31-dev/pulpkit-ui@1.1.0`. Use the scoped import name. Release CI verified remote integrity and authenticated installation. Anonymous installation is not asserted.

### shadcn

Use `npx shadcn@4.24.1 add https://brajesh31-dev.github.io/pulpkit-ui/r/toggle.json` in a configured consumer. Replace toggle with stepper, button or matrix. See [registry](REGISTRY.md).

## npmjs.com

No public unscoped npm version has been confirmed. UNPKG and esm.sh remain pending. Do not substitute unverified registry URLs.
