# Compatibility

PulpKit runs in a browser, not on the server. Serve the scripts over HTTP(S) and load custom elements on the client. The compatibility boundaries differ between the original animated components and the later native-first controls.

| Feature | Requirement or boundary |
| --- | --- |
| Control registration and isolation | Custom Elements and Shadow DOM. These are required to use PulpKit rather than a native replacement. |
| Interaction | Use a browser that supports the required native controls and events. The original engine also uses Pointer Events and Canvas. |
| Engine rendering | The original animated controls use Canvas and can use WebGL2. Test their fallback on the target browser. The five gallery additions do not require WebGL2 to change state or accept input. |
| Forms | The form-associated components rely on `ElementInternals`. Verify submission, validation where offered, and reset in the host browser. Use native fields if that behavior is not available. Citrus Segment Tabs is navigation, not a form field. |
| Sound | Web Audio is optional and may require user activation. Keep state and results understandable with sound disabled. |
| Motion and contrast | Respect reduced-motion settings and preserve a visible focus indicator. Check forced colors and zoom on the target browser rather than assuming palette parity. |

The [browser workflow](https://github.com/brajesh31-dev/pulpkit-ui/actions/workflows/cross-browser.yml) defines the current Chromium, Firefox, and WebKit automation matrix. Report results against an exact commit or version. WebKit automation is not physical Safari certification, and browser smoke tests are not a claim about all devices or assistive technologies.

For older or restricted environments, prefer a labeled native checkbox, range, radio group, select, or button that matches the task. See [Accessibility](ACCESSIBILITY.md), [Testing](TESTING.md), and [Known limitations](LIMITATIONS.md).
