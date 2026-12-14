# Release status

Baseline: initial commit b3887c607aea0da0b8a4b66dbd6d538f1afbe919. Four components, existing standalone bundles, twelve fruit WebP sprites, five concept images and existing Chromium regression tooling. No GitHub Releases were listed at baseline.

The private 0.1.0 candidate is not a published npm version. CI, Pages and registry acceptance depend on actual successful workflow runs and live endpoint checks. The existing MIT license includes multiple copyright notices; preserve them in all redistribution and establish asset rights before stable publication. No independent rights audit has been performed.

## Automated verification infrastructure

The repository now has CI, local archive installation checks, a three-engine Playwright matrix, Pages deployment and an explicitly gated GitHub Release workflow. Candidate archives are CI artifacts, not public registry publications. Check the latest Actions run for the exact commit before promoting a candidate. Do not infer success from workflow configuration alone.
