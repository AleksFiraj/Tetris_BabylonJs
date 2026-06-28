# Tetris 3D — Babylon.js

A 3D Tetris game built from scratch using **Babylon.js** — the powerful WebGL/WebGPU rendering engine. This project reimagines the classic Tetris experience in a fully rendered 3D environment with smooth controls, progressive difficulty, and ghost piece preview.

![Babylon.js](https://img.shields.io/badge/Babylon.js-CDN-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![License](https://img.shields.io/badge/license-MIT-brightgreen)

## Features

- **3D Rendered Board** — 10×20 grid rendered with Babylon.js box meshes and dynamic materials
- **All 7 Tetrominoes** — I, O, T, S, Z, J, L pieces with rotation support
- **Ghost Piece** — Semi-transparent preview showing where the piece will land
- **Progressive Difficulty** — Drop speed increases with each line cleared (1000ms → 300ms minimum)
- **Line Clearing & Scoring** — +100 points per cleared line with real-time score display
- **Hard Drop** — Instantly drop pieces to the bottom with spacebar
- **Orbiting Camera** — ArcRotateCamera for a dynamic 3D perspective of the board
- **Scene Management** — Menu system with scene transitions powered by Babylon.js GUI

## Demo

To run locally:

```bash
git clone https://github.com/AleksFiraj/Tetris_BabylonJs.git
cd Tetris_BabylonJs
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

## Controls

| Key | Action |
|-----|--------|
| ← → | Move piece left/right |
| ↓ | Soft drop (one row down) |
| ↑ | Rotate piece |
| Space | Hard drop (instant) |

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Babylon.js** | 3D rendering engine (WebGL/WebGPU) |
| **Babylon GUI** | In-game UI overlays (score, menus) |
| **Node.js + Express** | Lightweight static file server |
| **Vanilla JavaScript (ES Modules)** | Game logic with zero build step |

## Architecture

```
├── server.js              # Express server (port 3000)
└── public/
    ├── index.html         # Entry point + CDN imports
    ├── main.js            # Engine bootstrap & scene orchestration
    ├── utils.js           # Matrix rotation utilities
    └── scenes/
        ├── constants.js   # Board config & tetromino definitions
        ├── gameScene.js   # Core game loop, rendering & input
        ├── menuScene.js   # Main menu with PLAY button
        └── settingScene.js# Settings scene (placeholder)
```

### How It Works

1. **Engine Initialization** — A single Babylon.js engine renders on a fullscreen canvas
2. **Scene Switching** — Three scenes (menu, game, settings) are created at startup; a `currentScene` pointer controls which renders
3. **Game Loop** — A recursive `setTimeout` drives piece gravity while `registerBeforeRender` updates the 3D grid every frame
4. **Collision Detection** — Validates moves against board boundaries and locked cells before applying
5. **Rendering** — 200 pre-allocated box meshes have their materials updated each frame based on game state (empty, locked, active, ghost)

## Game Mechanics

- **Spawning:** Random piece type, starts at column 4, row 0
- **Gravity:** Pieces drop at configurable intervals, accelerating as lines are cleared
- **Locking:** When a piece can't move down, it merges into the board state
- **Line Clear:** Full rows are removed and the board shifts down
- **Game Over:** Triggered when a new piece overlaps existing blocks at spawn

## Future Improvements

- [ ] Hold piece functionality
- [ ] Next piece preview
- [ ] T-spin and combo scoring
- [ ] Sound effects and music
- [ ] High score persistence (localStorage)
- [ ] Mobile touch controls
- [ ] Multiplayer mode

## Prerequisites

- **Node.js** (v16+)
- A modern browser with WebGL support

## License

MIT

---

Built with [Babylon.js](https://www.babylonjs.com/) — the open-source 3D engine for the web.
