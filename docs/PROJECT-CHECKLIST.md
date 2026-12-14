# PulpKit repository checklist

This checklist tracks the work required for the PulpKit upgrade. A file's presence is not proof it is complete. Keep discovery, local verification, hosted verification and publication separate.

| Area | Already in the repo | Still required before the upgrade is complete |
| --- | --- | --- |
| Project and community | [README and installation overview](../README.md), [MIT license](../LICENSE), [conduct policy](../CODE_OF_CONDUCT.md), [support](../SUPPORT.md), [contribution guide](../CONTRIBUTING.md), [governance](../GOVERNANCE.md), [citation](../CITATION.cff) | Deepen the maintainer and contributor instructions where they are still brief. Record authorship and asset rights with verified facts; do not invent a credits list. Reconcile the final changelog and supported-version policy. |
| Configuration and GitHub | [EditorConfig](../.editorconfig), [ignore rules](../.gitignore), [CODEOWNERS](../.github/CODEOWNERS), [Dependabot](../.github/dependabot.yml) | Review each active issue/PR template and dependency workflow. Add narrowly useful ownership, release-note, type-check, or linter configuration only where exercised. Verify description, homepage and topics against real destinations. |
| Architecture and developer docs | [Architecture](ARCHITECTURE.md), [developer guide](DEVELOPMENT.md), [flowcharts](DIAGRAMS.md), [engine design notes](../making-of/README.md) | Finish removing obsolete source paths, document state/renderer boundaries and build inputs, and keep source and generated files synchronized. Add decision records for consequential changes. |
| API and design | [API overview](API.md), component guides, original themed banners, [compatibility](COMPATIBILITY.md), [accessibility](ACCESSIBILITY.md) | Publish clear contracts and examples for each new control. Document responsive sizing, focus/keyboard behavior, reduced motion and material standards. Do not imply compliance certification. |
| Security, privacy, and legal | [Private reporting](../SECURITY.md), [security engineering](SECURITY-ENGINEERING.md), and repository audit/CodeQL | Confirm shipped asset rights and required notices, least-privilege workflows and dependency status. Document actual client-side data behavior and boundaries. Address findings, not just counters. |
| Tests and workflows | [Test strategy](TESTING.md), deterministic build, syntax, offline archives, touch/component checks, browser matrix, Pages checks | Add tests for new options, keyboard behavior, form reset, cancellation, visual fallback and regression edges; report what actually ran. Reuse related jobs rather than adding workflows with no distinct check. |
| Build, package and release | [Release process](RELEASE-PROCESS.md), [distribution guide](DISTRIBUTION.md), generated browser assets, per-component package groundwork | Finish independent component archive and installation checks; verify final GitHub Release and GitHub Packages separately. Stable tags stay intact. Public npm publication is handled by the maintainer. |
| Deployment, SEO and branding | [Gallery](../gallery/index.html), static Pages workflow, branded README graphics, and existing versioned links | Verify live component pages, exact deployment SHA, accessible preview images, truthful badges and complete catalog navigation. Do not add pretend server infrastructure. |
| Automation and developer tools | Build, docs, browser and release tools under [tools](../tools/) | Verify each tool’s documented inputs and checks, remove obsolete duplication in the generator, and preserve portable local commands. |
| Examples and demos | Standalone original demos and the [Peel Radio Rail preview source](../peel-radio/index.html) | Add a working preview for every new control, including accessible interaction, realistic use cases, and verified install examples. |
| Performance and monitoring | [Performance guide](PERFORMANCE.md), WebGL2 fallback and per-control script selection | Measure a named mobile and desktop scenario, document what is actually measured, and avoid unverified FPS or performance claims. |
| Audit and community closeout | [Roadmap](ROADMAP.md), [release evidence](RELEASE-STATUS.md), [moderation and reporting](../CODE_OF_CONDUCT.md) | Recheck all issues, ordinary and Dependabot PRs, security results and same-SHA hosted workflows. Resolve real problems, verify no unreconciled work is lost, and finish with the default branch. |
| Not applicable without a product change | This is a static browser component library, not a backend, containerized service, or ML project | Database schemas, REST credentials/webhooks, model datasets, training/inference infrastructure, load-service deployments, and alternative package managers' lockfiles do not belong here unless the architecture changes. |

## Evidence required per control

An entry counts as implemented when it has a distinct user task, working source and demo, documented input/output contract, appropriate types and package files, and passing interaction checks. Before a release, verify the corresponding archive and deployed route; do not count a planning row, source file alone, generated stub, or a visual-only variation.

## Exit criteria

1. Recheck current `main` and run deterministic build, browser, accessibility-oriented, package and security gates.
2. Check exact latest GitHub deployment, package and release locations, keeping all versioned evidence distinct.
3. Resolve or record the defensible disposition of every open PR and issue; do not discard unique branch work. Check that only the default branch remains after cleanup.
4. Document remaining limitations, whether metrics were sampled, and which versions consumers can actually install. For future work, update the [roadmap](ROADMAP.md) instead of calling it shipped.
