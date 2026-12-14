# Installation

Choose an installation path before copying a command:

| Goal | Where to start |
| --- | --- |
| Try the hosted demos without installing anything | [Interactive gallery](https://brajesh31-dev.github.io/pulpkit-ui/gallery/) |
| Embed one component as a script | [Component documentation](docs/README.md#component-references) |
| Use a pinned source archive or supported registry package | [Installation guide](docs/INSTALLATION.md) and [release status](docs/RELEASE-STATUS.md) |
| Work on PulpKit itself | [Quick start](QUICKSTART.md) and [development guide](docs/DEVELOPMENT.md) |

Use an HTTP(S) server rather than opening local demos as `file:` URLs. Run components on the browser side; for an SSR application, register them only after the browser environment is available. Load the optional shared core before the five gallery additions if you want their shared sound. Do not install from a registry until you have verified the exact package name, published version, and channel you intend to use.
