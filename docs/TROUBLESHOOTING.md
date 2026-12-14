# Troubleshooting

| Symptom | Check |
|---|---|
| Element appears empty | Load the script, serve over HTTP and check customElements.get with the documented tag. |
| Nectar effect is missing | Check WebGL2 availability; Canvas fallback is expected when unavailable. |
| No sound | Browser audio requires a user gesture; check the shared sound flag and device mute. |
| Form value missing | Confirm the correct name, association and disabled state; use the documented form-associated controls. |
| SSR reference error | Move runtime import to client lifecycle; type-only imports are safe. |
| Package 401/403 | Check scope registry and GitHub package permissions; never paste credentials into issues. |
| Registry CLI fails | Use the full hosted JSON URL and pinned CLI in a configured consumer. |
| Stale generated files | Run npm run build and then npm test. |

For a reproducible issue include version, browser, exact component, minimal HTML and expected versus actual behavior. Remove secrets from logs. See [support](../SUPPORT.md).
