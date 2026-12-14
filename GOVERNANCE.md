# PulpKit UI governance

[Brajesh Kumar](https://github.com/brajesh31-dev) is the project's maintainer. He defines scope, reviews changes to public behavior and documentation, and approves release and registry publication. See [Maintainers](MAINTAINERS.md) and [Contributors](CONTRIBUTORS.md) for the distinct roles.

## Decisions

A proposal should describe the user problem, affected controls and compatibility costs. Prefer native form and keyboard semantics. Record decisions that affect component boundaries, distribution or public APIs in the documentation. Test fixes against a real reproduction and preserve visual and package behavior when a change does not target those areas. A security or dependency change must have a documented test or a clear explanation of why it is deferred.

## Integration and releases

The default branch, `main`, holds integrated work. Temporary branches may be used for review; remove one only after verifying it has no unique work to preserve. A release requires exact-source build and browser checks, security and dependency review, archive verification, and verified Pages when applicable. Keep public Pages, a version-tagged GitHub Release, and each registry distinct. Do not replace previously published tags or packages to revise history. The [release process](docs/RELEASE-PROCESS.md) explains how to verify each channel.

## Reporting

Use [Support](SUPPORT.md) for usage or issue triage, [Security](SECURITY.md) for private vulnerability reports, and the [Code of Conduct](CODE_OF_CONDUCT.md) for conduct concerns. Follow [Contributing](CONTRIBUTING.md) for change proposals.
