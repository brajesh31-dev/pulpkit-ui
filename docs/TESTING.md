# Verification strategy

| Gate | Command or workflow | Coverage |
|---|---|---|
| Build and structure | npm test | deterministic bundles/docs, syntax, exports and notices |
| Package | npm run check:package | offline archive installation and export resolution |
| Legacy browser | npm run test:browser with HTTP server and Chrome | pointer, touch, keyboard and form regressions |
| Cross-browser | cross-browser.yml | Chromium, Firefox, WebKit, responsive routes, form reset and disabled fields |
| Distribution | distribution.yml | npm, pnpm, Yarn, Bun archive parity; real shadcn CLI |
| Deployment | pages.yml | live routes and exact deployed commit |
| Security | codeql.yml and repository-audit.yml | static analysis, syntax, pinned actions and dependency audit |

Test a change in an isolated browser context and assert observable state rather than private rendering internals where possible. Reproduce input bugs at narrow and wide widths. Confirm keyboard navigation, disabled states, canceled gestures, reset and form submission. Test the WebGL and fallback paths independently when renderer code changes. Preserve CI logs and commit IDs. Current results come from the [Actions dashboard](https://github.com/brajesh31-dev/pulpkit-ui/actions); v1.0.0 evidence is in [release status](RELEASE-STATUS.md).

Automated smoke tests do not certify WCAG, full physical-device compatibility, visual fidelity or security. Framework consumer builds and real assistive-technology checks remain separate gates.
