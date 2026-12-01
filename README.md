# Graphite Blue

Graphite Blue is a dark theme for Paseo with graphite surfaces, neutral text, and blue accents. The palette starts with `#1E1E1E`, `#D4D4D4`, and `#007ACC`, drawing on the [Visual Studio Code dark palette](https://github.com/microsoft/vscode/blob/main/extensions/theme-defaults/themes/dark_vs.json).

## Use

Requires Paseo 0.18.2 or later. Install from GitHub:

```sh
paseo plugin add git:WimRhei/paseo-graphite-blue-theme
```

Select **Graphite Blue** in **Settings → Appearance → Theme**. To use Inter, select it as the interface font in Appearance on a device where it is available.

The plugin registers a palette through the Paseo theme API. Fonts and layout are managed by Paseo's own settings.

## Develop

```sh
npm ci --ignore-scripts
npm run typecheck
npm pack --dry-run --ignore-scripts
```
