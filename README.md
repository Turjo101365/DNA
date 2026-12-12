<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/brand/banner-dark.svg">
  <img alt="Human Bio-Simulator 3D: Touchless anatomy and DNA, right in the browser." src="docs/brand/banner-light.svg" width="100%">
</picture>

**A browser-native 3D biology simulator controlled by hand gestures.** MediaPipe tracks 21 hand landmarks on-device to rotate, zoom and freeze Three.js models of the heart, brain, lungs, gut and an uncoiling DNA helix, with live vital telemetry and a local Ollama assistant — in English and Bangla.

![Three.js: WebGL 2](https://img.shields.io/badge/Three.js-WebGL%202-1F1214?logo=threedotjs) ![MediaPipe: WASM](https://img.shields.io/badge/MediaPipe-WASM-1F1214?logo=google) ![React: 18](https://img.shields.io/badge/React-18-1F1214?logo=react) ![Ollama: local AI](https://img.shields.io/badge/Ollama-local%20AI-1F1214?logo=ollama)

|  |  |
| --- | --- |
| **Live app** | <https://human-bio-simulator-dna.onrender.com> (allow the webcam for gestures) |
| **Repository** | https://github.com/Turjo101365/dna |

<p align="center">
  <img src="docs/screens/overview.webp" width="1200" alt="Bio-Simulator: a 3D heart with gesture guide and heart telemetry panels">
</p>

**Contents:** [In 30 seconds](#in-30-seconds) · [How it works](#how-it-works) · [What's inside](#whats-inside) · [Screenshots](#screenshots) · [Tech stack](#tech-stack) · [Quick start](#quick-start) · [Project structure](#project-structure) · [Limitations](#limitations) · [Team](#team) · [Full documentation](docs/DOCUMENTATION.md)

## In 30 seconds

- **The problem.** Textbooks and plastic models cannot show how organs move, and most 3D viewers are mouse-only and cloud-dependent.
- **What we built.** Five animated systems with a gesture engine, raycast inspector and vital-sign HUD.
- **How we use AI.** Vision runs on-device (WASM); an optional local Ollama model answers questions using the live telemetry.
- **Where it stands.** Live; works with any webcam. No video leaves the device.

## How it works

```mermaid
flowchart LR
  W["Webcam"] --> M["MediaPipe Hands<br/>21 landmarks · WASM"]
  M --> G["Gesture engine<br/>rotate · zoom · freeze"]
  G --> T["Three.js scenes<br/>heart · brain · lungs · gut · DNA"]
  T --> H["Telemetry HUD"]
  H --> O["Ollama assistant<br/>(optional, local)"]
```

## What's inside

| For | What they get |
| --- | --- |
| Students | 3D models of the heart, brain, lungs, gut, skeleton and an uncoiling DNA helix, with live (illustrative) vital telemetry |
| Presenters | Hands-free control: MediaPipe tracks 21 hand landmarks on-device to rotate, zoom and freeze the model; mouse, touch and hotkeys also work |
| Everyone | A context-aware AI assistant (local Ollama, offline fallback answers) and an English ⇄ Bangla interface |

## Screenshots

Every page, one picture each. Captured from a local run (`npm run dev`); no webcam was attached, so the camera panel shows offline.

<table>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/heart.webp" alt="Heart"><br><sub><b>Heart</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/brain.webp" alt="Brain"><br><sub><b>Brain</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/lungs.webp" alt="Lungs"><br><sub><b>Lungs</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/viscera.webp" alt="Digestive &amp; renal"><br><sub><b>Digestive &amp; renal</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/dna.webp" alt="DNA helix"><br><sub><b>DNA helix</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/bangla.webp" alt="Bangla interface"><br><sub><b>Bangla interface</b></sub></td></tr>
</table>

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, Vite 5, Tailwind CSS 4, lucide-react |
| 3D | Three.js 0.160: procedural organ models, GLTF DNA model, custom shaders |
| Vision | MediaPipe Tasks Vision (hand landmarker), WASM bundled locally |
| AI | Ollama (llama3.2:3b and others) through a Vite proxy, with an offline knowledge base |
| Hosting | Render static site |

## Quick start

```bash
npm install
npm run dev        # allow the webcam for gestures
npm run build      # production build in dist/
```

Optional AI assistant: install Ollama and run `ollama run llama3.2:3b`; the dev server proxies `/api/ollama` to `http://127.0.0.1:11434`.

## Project structure

```text
src/
├── components/     3D viewer, DNA viewer, camera feed, gesture HUD, AI chat drawer, telemetry bar
├── models3d/       heart, brain, lungs, visceral, skeleton and DNA models
├── handTracking/   MediaPipe hand tracker and gesture detector
├── controls/       smoothing, zoom bounds and hotkeys
├── services/       Ollama client and prompt context
└── i18n/           English and Bangla strings
public/models/      hand_landmarker.task, dna.glb
public/wasm/        MediaPipe WebAssembly binaries
```

## Limitations

- An educational visualisation, not a clinical tool; physiological values are illustrative.
- The AI assistant needs Ollama running locally.

## Team

| Name | Role | GitHub |
| --- | --- | --- |
| Tanmoy Chowdhury Turjo | Architecture, computer vision, 3D models, localisation | [@Turjo101365](https://github.com/Turjo101365) |

## Licence

No licence file has been added yet; all rights reserved by the authors until one is.

## Acknowledgements

Hand tracking uses Google MediaPipe; 3D rendering uses Three.js. Physiological values are illustrative, for teaching only.

---

<p align="center"><sub>Part of <a href="https://github.com/Turjo101365">Tanmoy Chowdhury Turjo</a>’s portfolio · <a href="https://turjo-portfolio.onrender.com">turjo-portfolio.onrender.com</a></sub></p>
