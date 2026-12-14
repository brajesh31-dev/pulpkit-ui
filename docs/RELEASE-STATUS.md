# Release status

Baseline: initial commit b3887c607aea0da0b8a4b66dbd6d538f1afbe919. Four components, existing standalone bundles, twelve fruit WebP sprites, five concept images and existing Chromium regression tooling. No GitHub Releases were listed at baseline.

The private 1.0.0 candidate is not a published npm version. CI, Pages and registry acceptance depend on actual successful workflow runs and live endpoint checks. The maintainer confirmed on December 14, 2026 that all source code and artwork are his own work. The MIT license now lists Brajesh Kumar as the sole copyright holder; its full terms remain required in redistribution. This ownership declaration is self-reported, not independently verified.

## Automated verification infrastructure

The repository now has CI, local archive installation checks, a three-engine Playwright matrix, Pages deployment and an explicitly gated GitHub Release workflow. Candidate archives are CI artifacts, not public registry publications. Check the latest Actions run for the exact commit before promoting a candidate. Do not infer success from workflow configuration alone.

## 1.0.0 authorization

The maintainer requested publication of PulpKit UI following CelRift-UI's distribution model. The release plan targets 1.0.0. Only successful exact-commit gates and remote verification establish publication. GitHub package visibility and npm trusted publishing are independent of GitHub release authorization.
