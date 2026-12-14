# Quick start

1. Open the [interactive gallery](https://brajesh31-dev.github.io/pulpkit-ui/gallery/).
2. Choose a control for the task. Use Citrus Segment Tabs for views, Orchard Combobox for one searchable choice, Pectin Chip List for multiple choices, Zest Segmented Choice for one intensity, and Preserve Palette for drafting and sealing a recipe.
3. Use the corresponding guide linked in the [documentation hub](docs/README.md) for its exact markup and events.

To try an existing release, download it from [GitHub Releases](https://github.com/brajesh31-dev/pulpkit-ui/releases). To try the entire gallery at its current source revision, clone the repository and serve it over HTTP:

```sh
git clone https://github.com/brajesh31-dev/pulpkit-ui.git
cd pulpkit-ui
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/gallery/`. For local development, run `npm test` with the Node.js version in [Installation](docs/INSTALLATION.md). The gallery and individual demo pages do not require a runtime package installation. A hosted demo is not evidence that a registry version was published.

Next: [Installation](INSTALL.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Release status](docs/RELEASE-STATUS.md).
