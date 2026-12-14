# Engineering and release roadmap

Reference standard: CelRift-UI. Preserve the four PulpKit controls and all applicable license notices. A gate is closed only with evidence on an identified commit.

| Milestone | Acceptance gate |
| --- | --- |
| 01 | Repository inventory and hygiene |
| 02 | Full source, engine, demo, asset and tool audit |
| 03 | Fix confirmed defects with regression tests |
| 04 | Deterministic build, packaging, manifests and registry |
| 05 | All four controls: interaction, accessibility, forms, fallback and performance |
| 06 | Showcase, install examples and live preview |
| 07 | API, community, AI and integration documentation |
| 08 | CI, security, pinned dependencies and release gates |
| 09 | Chromium, Firefox, WebKit, framework and package-consumer verification |
| 10 | Stable version, licensing, checksummed artifacts and release notes |
| 11 | Authorized npm publication and exact-version consumer test |
| 12 | GitHub Packages publication and authenticated consumer test |
| 13 | jsDelivr exact-version delivery |
| 14 | UNPKG exact-version delivery |
| 15 | esm.sh browser module import verification |
| 16 | shadcn hosted item and actual installer verification |
| 17 | GitHub Release tag and checksummed archives |
| 18 | Stable Pages promotion and metadata |
| 19 | Cross-channel consistency and regression acceptance |
| 20 | Maintenance and dependency monitoring |

## Verified baseline and open gates

The [v1.0.0 workflow](https://github.com/brajesh31-dev/pulpkit-ui/actions/runs/49187422093) verified release commit `bcc5f53c7ed70fa3323af7b35276e70101d0f473` against CI, three browser engines, distribution compatibility and live Pages content. [GitHub Releases](https://github.com/brajesh31-dev/pulpkit-ui/releases/tag/v1.0.0) provides source and browser ZIPs, scoped and unscoped tarballs, the release kit and SHA-256 checksums. Its GitHub Packages job verified an authenticated install. Release evidence and unverified surfaces are recorded in [release status](RELEASE-STATUS.md).

- The current mainline contains a post-1.0.0 regression fix for canceled pointer gestures. The original release and its archives are not overwritten.
- v1.0.0 public npm installation and npm-backed CDN checks are still open. Do not describe GitHub Packages or a downloaded tarball as public npm.
- Live registry payload parity and isolated local shadcn installation passed; this is not the same as running an installer in a consumer against the live endpoint.
- Reduced-motion behavior, assistive-technology verification and browser/framework interactions beyond the tested cases remain open. Do not infer them from a build or a smoke test.
