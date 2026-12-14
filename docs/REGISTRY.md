# Hosted component registry

The four item definitions live in registry.json and are generated from tools/spec.mjs. Each contains a standalone script and the MIT license. The Pages workflow builds and serves JSON under r/.

~~~sh
npx shadcn@4.24.1 add https://brajesh31-dev.github.io/pulpkit-ui/r/toggle.json
~~~

Repeat for stepper, button and matrix. The expected destination is public/pulpkit-ui/{component}.js with shared LICENSE. The distribution workflow tested the real CLI in an isolated configured consumer, checked installed bytes and preserved a sentinel. The release workflow verified deployed item contents against source. This does not make PulpKit a React component library. Serve the installed JS in the client and use the registered element.

To test a change run `CHECK_MODE=registry python3 tools/check-distribution.py`. Avoid editing generated registry files; change the specification and rebuild.
