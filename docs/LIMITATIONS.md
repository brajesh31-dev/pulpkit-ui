# Known limitations

- One canvas per element can exhaust browser GPU contexts in very large lists; use these controls selectively.
- Touch gestures capture within the stage; leave surrounding space for mobile page scrolling.
- The warm alabaster design assumes a light surface; test contrast on different backgrounds.
- Embedded image payloads are substantial; load only the needed components.
- WebGL2 nectar rendering is optional; the 2D path is not visually identical.
- Screen readers, real-device Safari and reduced-motion parity need additional verification; provide accessible native alternatives.
- Browser-only runtime is not SSR-safe without client deferral.
- Public npmjs.com, UNPKG and esm.sh are not published/verified channels.
