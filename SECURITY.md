# Security policy

## Supported releases

| Version | Status |
|---|---|
| 1.0.x | Current release line; use latest verified patch |
| Pre-release candidates | Not supported for production |

## Report privately

Use GitHub private vulnerability reporting if enabled, or contact the maintainer through [his portfolio](https://brajesh31.com/#contact) to establish a private channel. Provide affected version/commit, minimal safe reproduction, impact, browser and suggested mitigation. Do not publish exploit details, tokens, personal data or customer logs. Reports are handled on a best-effort basis; no fixed response SLA is promised.

The library is browser-side presentation, not an authorization layer. Treat form values and events as untrusted; enforce application validation and authorization independently. Keep credentials out of .npmrc commits and use versioned archives with integrity checks. See [security engineering](docs/SECURITY-ENGINEERING.md).
