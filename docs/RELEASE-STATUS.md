# Release status

Baseline: initial commit b3887c607aea0da0b8a4b66dbd6d538f1afbe919. Four components, existing standalone bundles, twelve fruit WebP sprites, five concept images and existing Chromium regression tooling. No GitHub Releases were listed at baseline.

The checked-in application manifest is private. GitHub Releases and GitHub Packages have distributed v1.1.0; public npm is a separate, unverified channel. The maintainer confirmed on December 14, 2026 that all source code and artwork are his own work. The MIT license now lists Brajesh Kumar as the sole copyright holder; its full terms remain required in redistribution. This ownership declaration is self-reported, not independently verified.

## Automated verification infrastructure

The repository now has CI, local archive installation checks, a three-engine Playwright matrix, Pages deployment and an explicitly gated GitHub Release workflow. Candidate archives are CI artifacts, not public registry publications. Check the latest Actions run for the exact commit before promoting a candidate. Do not infer success from workflow configuration alone.

## Latest stable: v1.1.0

- [GitHub Release](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.1.0) includes a source ZIP, browser ZIP, umbrella tarball, five optional component archive downloads and SHA256SUMS. All eight downloadable archives matched the published checksums. The tag points to `81aac0279e677eae78025d4ea72480583e3c5fb9`.
- [GitHub Packages workflow](https://github.com/brajesh31-dev/pulpkit-ui/actions/runs/49378558203) verified the umbrella package `@brajesh31-dev/pulpkit-ui@1.1.0`. Separate registry packages were not published, per the release scope. This does not affect the component downloads attached to the one GitHub Release.
- All five gallery additions are live, their shadcn entries were installed through the CLI fixture, and GitHub-backed jsDelivr scripts matched the tagged source bytes. See the [final verification record](../reports/FINAL_VERIFICATION.md) for exact runs.
- Public npm publication is separate and was not attempted.

## Previous stable: v1.0.2

- [GitHub Release and checksum manifest](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.0.2), with five downloadable archives plus `SHA256SUMS`. The [release workflow](https://github.com/brajesh31-dev/pulpkit-ui/actions/runs/49189719920) re-downloaded the assets, verified checksums and checked the scoped GitHub Packages install.
- The release includes fixes for canceled pointer interactions and the optional capture helper. The [live Pages gallery](https://brajesh31-dev.github.io/pulpkit-ui/) updates from `main`; releases and tagged CDN scripts are version-pinned.
- All four v1.0.2 standalone scripts byte-matched their tagged source on GitHub-backed jsDelivr.
- Public npm and npm-backed CDNs have not been published or verified. GitHub repository-backed jsDelivr is a separate channel.

## Historical v1.0.0 publication evidence

- [Release and downloadable archives](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.0.0), including source ZIP, browser ZIP, scoped and unscoped tarballs, release kit and SHA-256 checksums. The workflow downloaded the release attachments and verified the checksums.
- [Authorized release workflow](https://github.com/brajesh31-dev/pulpkit-ui/actions/runs/49187422093) checked the exact release commit, public Pages deployment, hosted shadcn file parity, and the scoped GitHub Packages install. The compatibility workflow exercised npm, pnpm, Yarn, Bun and a local shadcn registry consumer.
- The source audit checked all four authored control paths, 12 source WebPs and all 24 embedded copies. All bundles carried the complete MIT notice. A React/Vite production fixture bundled the four components; React SSR produced their tags with custom-element registration deferred. Those checks do not establish assistive-technology, motion-preference or framework runtime coverage.
- Public npm and its versioned CDN consumers are not confirmed. See [distribution](DISTRIBUTION.md) for the difference between a repository-backed CDN and a public registry-backed CDN.

## Follow-up regression

A canceled pointer gesture must stop its stroke without committing a tap. The new cross-browser case covers touch cancellation, an unrelated pointer release, a delayed release after cancellation, normal button reset, and ending a hold when a control becomes disabled.

## Historical v1.0.0 distribution checks

All six release assets were downloaded and checksummed, scoped GitHub Packages integrity and authenticated install passed, and all four tagged jsDelivr scripts byte-matched source. The public npm name and version returned HTTP 404 during release preflight. This does not reserve the name. See [distribution](DISTRIBUTION.md) and [release run](https://github.com/brajesh31-dev/pulpkit-ui/actions/runs/49187422093).
