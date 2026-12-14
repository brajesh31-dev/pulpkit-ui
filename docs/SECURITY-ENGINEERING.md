# Security engineering

The runtime has no declared external dependencies. Development tools and GitHub Actions are separate supply-chain surfaces. Prefer SHA-pinned actions and exact browser tool versions. Use least-privilege workflow permissions and do not persist checkout credentials. Never execute untrusted PR artifacts in privileged workflows. Registry tokens remain in runner environments; npm publication uses authorized identity only.

Review runtime markup, browser event boundaries, shader inputs, resource lifetime, form values and data flow. The gallery constructs markup from a static component catalog; do not interpolate URL/user data into it. The source audit inventories dynamic execution and markup sinks; findings need context and do not automatically prove exploitation. CodeQL and dependency audit results are recorded in Actions. A passing scan is not a guarantee of no vulnerabilities. Private alert visibility depends on GitHub repository permissions.

For consumers, prefer pinned assets, verified hashes, restrictive CSP appropriate to your application, server-side authorization and meaningful keyboard alternatives. See [security policy](../SECURITY.md).
