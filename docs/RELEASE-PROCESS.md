# Release process

The checkout is a private npm candidate. CI builds a local archive and SHA256SUMS for each successful static and consumer check. A stable GitHub Release requires the exact version tag, passing CI, cross-browser and Pages runs for the tagged commit, asset redistribution rights, and release authorization. The `release.yml` workflow validates those automated gates, creates a source ZIP and local npm archive and checksums, and only publishes when explicitly requested. It will not overwrite an existing release. The GitHub connector used for initial setup does not expose tag creation or workflow dispatch. Registry publication is separate and requires a verified publishing identity and exact-version integrity/consumer tests.

## Authorized initial release

The release plan committed under `.github/release-plan.json` triggers the initial release workflow. It checks the exact commit's CI, cross-browser, Pages and distribution results before creating immutable versioned release assets and publishing the scoped GitHub package. No credentials are stored in the repository. Public npm name preflight does not establish ownership; npm publication is only attempted using trusted publishing when the name exists and an authorized identity is configured. Check workflow results for actual status.
