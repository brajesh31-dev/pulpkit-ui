# PulpKit verification record

This record separates the deployed gallery from a new versioned release. **The release is not signed off until the gates below are checked on the final candidate.**

| Gate | Verified evidence or status |
| --- | --- |
| Five gallery additions | [Public gallery](https://brajesh31-dev.github.io/pulpkit-ui/gallery/) deployed with Citrus Segment Tabs, Orchard Combobox, Pectin Chip List, Zest Segmented Choice and Preserve Palette. Exact Pages source matching was verified on the gallery and later startup-fix commits. |
| Original four | The Toggle, Stepper, Button and Matrix component folders were byte-identical before and after the gallery changes. The gallery defers their loading; the original files and standalone routes remain unchanged. |
| Browser behavior | Local Chromium verified keyboard and touch, committed versus draft state, reset, and isolated form submissions where applicable. The GitHub browser workflow records hosted results per commit. |
| Performance | [Performance guide](../docs/PERFORMANCE.md) describes tested startup conditions, zero additional WebGL contexts on the tested direct new-card route, and measurement limitations. No device-wide timing guarantee. |
| Docs and contributor experience | The numbered table of contents and applicable repository documents were checked for internal links. Scope excludes backend and ML templates. |
| Packaging | The five scoped candidate archives resolved and installed offline in independent consumer fixtures. Offline verification is separate from GitHub Packages or public npm publication. |
| Secret scanning | Gitleaks v8.30.1, verified against the official archive digest, found no leaks in the 121 commits scanned at the prep checkpoint or in the staged documentation. Repeat on the final candidate and check GitHub's native alerts where available. |
| Security / malware | On the maintainer dashboard, Dependabot vulnerabilities, Code scanning for main, Secret scanning and Malware each showed zero open findings. Malware alerts were enabled before reading their queue. The prior ClamAV run examined 188 files with fresh signatures and found zero infected files. Repeat CodeQL, repository audit, Gitleaks and ClamAV on the final candidate. |
| Repository cleanup | The open issue and PR lists were empty at the cleanup checkpoint, including Dependabot. The Harvest branch was zero commits ahead and attached to merged PR #3; after removing it the branch list showed only `main`. Recheck all three conditions before release. |
| Versioned release | Pending. Verify an exact tag, archive hashes, GitHub Release and GitHub Packages individually. Public npm remains maintainer-owned. |

## Handoff

Record the final commit SHA, workflow URLs and outcomes, release tag, downloadable checksum verification, and each confirmed registry version. Do not turn a pending or inaccessible check into a pass. If signatures cannot be refreshed, record the malware scan as unavailable and leave the release gate open.
