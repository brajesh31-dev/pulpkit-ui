# Contributing to PulpKit UI

Start with the [roadmap](docs/ROADMAP.md) and the [documentation hub](docs/README.md). For a bug, include the control, page URL, release or commit, browser, input method, and the smallest steps that show the problem. For a proposal, describe the user task and why the existing controls do not cover it. Report vulnerabilities through [the private security process](SECURITY.md), not a public issue.

## Work from the right source

1. Clone the repository and use the Node version pinned in CI. Run `npm test` before changing anything.
2. For an original bundle, follow [Development](docs/DEVELOPMENT.md) to find the authored file and regenerate the outputs if your approved scope requires it. Do not edit the original four as part of a gallery addition or maintenance-only change.
3. For one of the five new controls, edit its component folder. Keep its demo, README, types and package manifest aligned. Browser state, keyboard behavior and form submissions belong to the component; artwork and optional motion belong to the gallery.
4. If a change affects a public interaction, test the gallery and the standalone demo. Verify keyboard and touch input, reduced motion, reset, supported inputs and errors. Run `npm run check:package` for packaging changes, and use the browser commands in [Testing](docs/TESTING.md).
5. Keep each commit to one changed file. In a PR, list the observable behavior, files affected, checks run, and compatible release channels. Do not imply that a successful local test means Pages or a package has shipped.

## Media, privacy and attribution

Keep applicable copyright and license notices. For new artwork, dependencies or excerpts, document the source and redistribution terms before proposing them for release. Do not include secrets, personal form values, production logs, unrelated generated files, or unverified media. Read the [Code of Conduct](CODE_OF_CONDUCT.md) before joining project discussions. See [Support](SUPPORT.md) if you cannot reproduce an issue.

## Report and triage before changing code

First check [known limitations](docs/LIMITATIONS.md) and [open issues](https://github.com/brajesh31-dev/pulpkit-ui/issues). A defect report should identify which interface is affected: the public gallery, a standalone demo, a checkout, or an installed archive. Those interfaces can be on different versions. If the gallery is slow, say whether the delay follows first load, scrolling to an original card, or a new-card interaction. Include the window width and whether hardware acceleration, reduced motion, or sound settings matter. A short reproduction is more useful than a screenshot alone. Remove cookies, request headers, contact details and private form values from anything you share.

An improvement proposal should show the user task, the behavior of the current control and how the new behavior can be tested. If the proposal adds a dependency or asset, explain the need, bundle impact, and attribution requirements. Do not change an existing control's event contract, installed path or behavior merely to showcase a different appearance.

## Local checks by change type

From the repository root, start with:

```sh
npm test
npm run check:package
```

The first command checks deterministic generated output, structure and syntax. The second packs the umbrella archive and checks that an isolated install resolves every declared export. Neither opens a browser. To exercise the actual demo, run a local static server and use the browser harness:

```sh
python3 -m http.server 8000
```

In another terminal, with Playwright and the desired browsers installed:

```sh
PULPKIT_BASE=http://127.0.0.1:8000/ npm run test:browser:cross
```

See [Testing](docs/TESTING.md) for the browser-selection environment variable and setup. Run more than one browser for custom-element lifecycle, native control semantics or renderer changes. Report any engine you did not test. Do not install unrelated dependencies into the root package; use a disposable fixture for framework or package-consumer checks.

| Change | Show at least this evidence |
| --- | --- |
| Docs and links | Verify local links, README anchors, paths and example commands. Distinguish current publication from a release candidate. |
| Input semantics or forms | Verify pointer, touch and keyboard, initial state, change events, disabled state, form submission and reset where applicable. Try more than one instance if focus or events changed. |
| Gallery or artwork | Check the actual gallery card and standalone demo. Test narrow and wide viewports, reduced motion, muted audio, and any change to loading or rendering. |
| Packaging | Verify the archive file list, declarations, package exports and offline installation in a clean directory. Retain license notices. |
| Workflow or dependency | Explain the exact change and permissions, and run the relevant checks on the final commit. Do not disable required checks to make the status green. |

## Review and release handoff

Put the observable result first in a PR. Provide the reproduction before and after, the commands actually run, and the supported release or distribution paths affected. If a test needs a particular browser build, help the reviewer reproduce it by naming that build and configuration. Link to the exact commit and Actions runs when they exist.

Check user-facing docs whenever you change a default, install command, custom-element name or emitted event. Update the component README first, then the overview or API docs if they intentionally duplicate that contract. Avoid announcing a package version that is not published; an offline archive install and a GitHub registry installation are different checks.

Maintainers should resolve issues and dependency PRs based on evidence, not simply close them to clear the queue. Before removing a branch, verify that its commits are reachable from `main` and that no open PR depends on it. Keep previously published tags and archives intact. The [release process](docs/RELEASE-PROCESS.md) covers packaging, protected credentials and per-channel verification.

## Examples of useful change descriptions

- **Gallery performance:** “Opening a direct link to the new card no longer loads the original preview scripts up front. The unchanged original controls mount when brought into view. Tested a narrow Chromium viewport and the full gallery smoke suite.”
- **Interaction control:** “Selecting a draft stops short of committing it. The host form still submits the last sealed recipe. Verified keyboard operation, cancellation and reset.”
- **Documentation only:** “The installation page now identifies the exact archive and where the package is published. Local links and anchors checked; no component behavior changed.”
