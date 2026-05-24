# AGENTS.md

## Overview

Pseudo-3D (2.5D) canvas rendering engine in vanilla JavaScript. No build step, no bundler, no package manager. Open `index.html` directly in a browser or serve with any static file server.

## Running

```bash
# Any static server works, e.g.:
npx serve .
python -m http.server
# Or just open index.html in a browser.
```

No tests, linter, or typecheck exist.

## Architecture

All functions are **global** — no ES modules, no imports. Script load order matters (defined in `index.html`):

1. `frog3d.js` — Core engine
2. `frog-ui.js` — UI components
3. `scene-tech.js`, `scene-maze.js`, `scene-block.js` — Scene plugins

### Core (`frog3d.js`)

`frog3d(dom, options)` returns an API object:
- `drawPath(points, options)` — draw a polyline
- `drawImage([x, y, z?], imgPath, hAlign, vAlign, scale)` — place an image in the 2.5D space
- `batchDrawImage(generatorFn, hAlign, vAlign, scale)` — batch image placement (generator returns `null` to stop)
- `clear()` — remove all drawn elements
- `refreshScene(options)` — reinit coordinate system with new options
- `positionAdapt()` — center the viewport on content
- `showGrid/hiddenGrid`, `showAxis/hiddenAxis`, `showUnitVector/hiddenUnitVector`, `showMouseTrace/hiddenMouseTrace`

The 2.5D projection is defined by two basis vectors `xv` and `yv` (defaulting to standard `[1,0]` and `[0,1]`). Changing these vectors skews the projection. `zHeight` controls how Z coordinates project vertically.

### UI (`frog-ui.js`)

Global functions: `toggleSwitch(container, opts)`, `slider(container, opts)`, `collapsible(container, opts)`, `messageBubble(msg, opts)`, `eyeButton(container)`.

### Scenes

Each scene follows the pattern `{init(), destroy(), sceneHandler}`. Scenes are registered in a `Map` and switched via the dropdown in `index.html`. The `sceneHandler` is lazily created and exposes a `generateScene()` or `generateMaze(rows, cols)` or `randomTerrain(cols, rows)` method.

- **tech** — random directed graph with auto-layout (`techScene()` in `scene-tech.js`)
- **maze** — DFS maze generation with tile sprites (`mazeScene()` in `scene-maze.js`)
- **block-world** — Perlin noise terrain with stacked block sprites (`blockScene(opts)` in `scene-block.js`)

## Conventions

- UI labels and code comments are in **Chinese**.
- Asset paths are hardcoded string constants in each scene file (e.g., `'tech/ball.png'`, `'maze/r1.png'`, `'block/dirt.png'`). Asset directories: `block/`, `maze/`, `tech/`, `img/`.
- `resource/` contains source `.psd` files for asset editing.
- `batchDrawImage` uses a generator pattern (callback returning `null` to signal end) instead of an array — this avoids building large intermediate arrays for block-world terrain.
