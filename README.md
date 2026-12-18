# LeanLift

Offline-first 4-day Upper/Lower condo gym tracker. Runs on GitHub Pages as an installable web app.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app (styles + script inline) |
| `manifest.json` | Install info: name, colours, icons |
| `sw.js` | Service worker: offline cache. Bump `CACHE_VERSION` to force every phone to re-download everything |
| `icons/` | Home-screen icons (180 for iPhone, 192/512 for Android) |
| `eslint.config.mjs` | Lint rules: @antfu/eslint-config + sonarjs cognitive complexity ≤ 15 + JSDoc on every function |

## Linting

`sw.js` lints directly. The app script is inline in `index.html`; copy the contents of its `<script>` tag into a `.js` file to lint it with the same command.

```bash
npm i -D eslint @antfu/eslint-config eslint-plugin-sonarjs eslint-plugin-jsdoc globals
npx eslint sw.js
```
