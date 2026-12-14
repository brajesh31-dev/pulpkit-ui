# Distribution

The [v1.0.2 release](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.0.2) includes browser ZIP, source ZIP, unscoped local tarball, scoped tarball, combined release assets ZIP and SHA256SUMS. On Linux/macOS verify downloaded assets with `sha256sum -c SHA256SUMS` (macOS can use `shasum -a 256 -c SHA256SUMS`). Verify every file you intend to use. The tagged release is immutable by project policy; the Pages preview is moving.

| Channel | Verified evidence |
|---|---|
| GitHub Release | Uploaded assets downloaded and checksum verified |
| GitHub Packages | Scoped tarball SHA-512 matched registry metadata and installed remotely with authorization |
| jsDelivr | Four tagged GitHub script URLs byte-matched source |
| shadcn | Local real CLI installation and deployed JSON parity |
| npm/pnpm/Yarn/Bun | Local exact archive consumption |

For each component name n (toggle, stepper, button, matrix), the pinned CDN URL is `https://cdn.jsdelivr.net/gh/brajesh31-dev/pulpkit-ui@v1.0.2/n/n.js` with both n placeholders replaced. The public npm name returned HTTP 404 during release preflight; that is not reservation or ownership. Do not claim npm-backed jsDelivr, UNPKG or esm.sh until the published version and consumer are verified.

See [release run](https://github.com/brajesh31-dev/pulpkit-ui/actions/runs/49187422093) and [installation](INSTALLATION.md).
