# PulpKit roadmap

## Gallery milestone: five additions

| Control | User task |
| --- | --- |
| [Citrus Segment Tabs](../citrus-tabs/README.md) | Navigate among view panels without turning navigation into a form field. |
| [Orchard Combobox](../orchard-combobox/README.md) | Search and commit a single selection. |
| [Pectin Chip List](../pectin-chips/README.md) | Edit a set of selections. |
| [Zest Segmented Choice](../zest-choice/README.md) | Choose one persistent intensity. |
| [Preserve Palette](../preserve-palette/README.md) | Draft and seal one recipe. |

The five additions sit alongside the original Chop Toggle, Berry Stepper, Burst Pedestal, and Swatch Matrix. Preserve those four implementations and their public behavior. Harvest Window and Peel Radio Rail are separate mainline demos and do not count toward these five. Ideas discussed before this milestone are not planned releases.

## Remaining release work

1. Verify the live gallery and individual demo routes for an exact Pages revision. Keep measured preview performance separate from device-wide guarantees.
2. Complete the applicable [project checklist](PROJECT-CHECKLIST.md). Navigation, contribution, compatibility, accessibility, privacy, notices, and install docs should match the actual project.
3. Pass the required build, browser, package, and security checks on the release candidate. Verify package exports, standalone workflows, and relevant content in the produced archives.
4. Publish and verify GitHub Release and GitHub Packages separately if authorized. Record the tag, source revision, and artifacts in [Release status](RELEASE-STATUS.md). Public npm publication remains outside this release work.

Do not count an idea, demo link, or prepared archive as a release. See [Release process](RELEASE-PROCESS.md) and [Distribution](DISTRIBUTION.md) for evidence required per channel.
