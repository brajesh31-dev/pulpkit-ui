# Performance and resource usage

Each standalone bundle embeds its shared engine and fruit imagery. Load only the controls the page actually uses; favor long-lived instances over repeatedly mounting large grids. WebGL contexts are a finite browser resource. The 2D path preserves core behavior if WebGL2 is unavailable. Use HTTP compression and immutable versioned assets in production. Avoid unrelated animations and measure frame time, memory and interaction latency on target hardware with browser developer tools. No universal frame-rate target or performance score is claimed. Record browser version, viewport, GPU and test scenario when reporting regressions.


## Gallery startup scheduling

The gallery loads the small shared runtime first. The original Toggle, Stepper, Burst, and Matrix scripts are unchanged; the gallery fetches and mounts each original preview when its card approaches the viewport or receives keyboard focus. This scheduling only applies to the gallery. Each original standalone route still loads normally. The shared rendering clock pauses when no original preview is near the viewport or when the tab is hidden and resumes as needed. The five new cards remain directly interactive; their short liquid accents use CSS instead of opening another WebGL context.

In a 390 × 844 mobile-sized Chromium viewport with 3× CPU throttling, one measured cold navigation to the Zest anchor opened four original WebGL contexts and downloaded four original scripts before the gallery-shell change. The same test afterward opened and downloaded zero there. The observed DOM-ready times were approximately 1.8 s and 0.17 s, respectively. Those figures describe a throttled, local comparison of the exact Pages source, not a guarantee on other devices or networks. The browser smoke test guards script deferral and verifies that the original controls remain reachable.
