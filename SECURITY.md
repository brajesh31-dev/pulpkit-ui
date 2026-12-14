# Security policy

## Supported releases

Use the latest verified version shown in [Release status](docs/RELEASE-STATUS.md) for the channel you use. Mainline previews, archives under review, and pages without a matching release tag are not stable releases. An older version is not promised a backport. GitHub Packages, public npm and Pages can have different publication states.

## Report privately

Prefer GitHub private vulnerability reporting when available. Otherwise use the [maintainer's contact page](https://brajesh31.com/#contact) to request a private channel. Include the affected version or commit, which distribution channel you used, a minimal safe demonstration, the affected browser or runtime, and the impact. Omit access tokens, personal records, production logs, or material that would unnecessarily expose another application. This project is maintained on a best-effort basis and does not promise a response deadline.

## Integration boundaries

PulpKit is client-side presentation. A custom event, submitted form value or animation does not authenticate a user or approve a transaction. Validate inputs and enforce authorization in the application using PulpKit. Keep checked-out release scripts, registry credentials and private test fixtures separate. Compare release archive checksums before installation when a checksum is available, and do not treat a passing scanner as proof of absence of risk.

See [security engineering](docs/SECURITY-ENGINEERING.md), [privacy](PRIVACY.md), and [support](SUPPORT.md).
