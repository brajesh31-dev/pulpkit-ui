# Framework integration

PulpKit is a custom-element library, not a framework binding. Install the local archive or scoped package and load the runtime once on the browser side. Use the tag in client markup. In React, Vue, Svelte, Angular and other frameworks, consult the framework's custom-element support and use a DOM ref to set non-string properties or subscribe to native custom events. Remove listeners when the owning view unmounts. Configure custom-element recognition in the template compiler when required. For SSR, defer the import until the client mounts; do not access window or customElements on the server. A plain HTML/JS integration is the verified baseline. Dedicated framework build fixtures are still outstanding.

~~~js
if (typeof window !== 'undefined') {
  await import('pulpkit-ui/toggle');
}
~~~

Replace the package name with the scoped equivalent for GitHub Packages. See [API](API.md) for element contracts and [examples](EXAMPLES.md).
