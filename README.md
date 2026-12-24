<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/banner-dark.svg?v=2">
    <img alt="Human Bio-Simulator 3D: Touchless anatomy and DNA, right in the browser." src="docs/brand/banner-light.svg?v=2" width="100%">
  </picture>
</p>

<h1 align="center">Human Bio-Simulator 3D</h1>

<p align="center">Touchless anatomy and DNA, right in the browser: rotate, zoom and freeze 3D organ models with hand gestures tracked on-device</p>

<p align="center">
  <img src="https://img.shields.io/badge/Three.js-0.160-000000?logo=threedotjs&logoColor=white" alt="Three.js 0.160">
  <img src="https://img.shields.io/badge/MediaPipe-hand%20landmarker-0097A7?logo=google&logoColor=white" alt="MediaPipe hand landmarker">
  <img src="https://img.shields.io/badge/React-18-20232A?logo=react&logoColor=61DAFB" alt="React 18">
  <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite 5">
  <img src="https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind 4">
  <img src="https://img.shields.io/badge/Ollama-local%20AI-000000?logo=ollama&logoColor=white" alt="Ollama local AI">
  <img src="https://img.shields.io/badge/app-live%20on%20Render-46E3B7?logo=render&logoColor=black" alt="Live on Render">
</p>

<p align="center">Heart, brain, lungs, gut and an uncoiling DNA helix, in <b>English and Bangla</b>.</p>

| | |
|---|---|
| **Live app** | <https://human-bio-simulator-dna.onrender.com> (allow the webcam for gestures) |
| **Repository** | <https://github.com/Turjo101365/DNA> |

<p align="center">
  <img src="docs/screens/overview.webp" width="1200" alt="Bio-Simulator: a 3D heart with gesture guide and heart telemetry panels">
</p>

## Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Request lifecycle](#request-lifecycle)
- [Gestures](#gestures)
- [Organ systems](#organ-systems)
- [Results](#results)
- [Quick start](#quick-start)
- [Deploy](#deploy)
- [Reliability](#reliability)
- [Limitations](#limitations)
- [Security and privacy](#security-and-privacy)
- [Credits](#credits)
- [Team](#team)

## Overview

Anatomy is hard to picture from a textbook, and touching a shared screen in a lab or a presentation is awkward. The Bio-Simulator renders organs and a DNA helix in 3D in the browser, and lets you control them with your hands: MediaPipe tracks 21 hand landmarks on-device, and simple gestures rotate, zoom, freeze or trigger each organ's signature reaction.

Two rules hold everywhere: **video never leaves the browser** (tracking runs in WebAssembly on your machine), and **values are illustrative, for teaching** — it is a visualisation, not a clinical tool.

### Key features

- **Five systems:** cardiovascular heart, neural brain, respiratory lungs, digestive and renal organs, DNA double helix.
- **Hand control:** open palm rotates, pinch zooms, two hands scale, fist freezes, point inspects, peace triggers, thumbs-up resets.
- **Live telemetry:** heart rate, breathing and brain-wave panels that react to the scene (illustrative values).
- **Raycast inspector:** point at a structure to highlight and name it.
- **AI assistant:** a context-aware chat that knows the current organ and its telemetry; local Ollama, with offline fallback answers.
- **Bilingual:** English ⇄ Bangla interface and assistant.
- **Labels:** the name of every part beside the model, with a line that follows it while it turns.
- **Voice:** say "show the lungs", "zoom in", "show labels" or "ফুসফুস দেখাও" (English and Bangla).
- **Quiz:** find the named part in the 3D model; a hint after two wrong tries, and the parts to practise at the end (English and Bangla).
- **Also works without a webcam:** mouse, touch and keyboard shortcuts.

### Keyboard shortcuts

| Key | Action |
|---|---|
| `1`–`5` | Heart, brain, lungs, visceral organs, DNA |
| `Space` | Toggle auto-rotation |
| `R` | Reset camera and zoom |
| `E` | Signature reaction (same as ✌️) |
| `C` | Open or close the AI assistant |
| `Q` | Start or end the quiz |
| `L` | Show or hide the names of the parts |

## Screenshots

Every page, one picture each. Captured from a local run (`npm run dev`); no webcam was attached, so the camera panel shows offline.

<table>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/heart.webp" alt="Heart"><br><sub><b>Heart</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/brain.webp" alt="Brain"><br><sub><b>Brain</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/lungs.webp" alt="Lungs"><br><sub><b>Lungs</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/viscera.webp" alt="Digestive &amp; renal"><br><sub><b>Digestive &amp; renal</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/dna.webp" alt="DNA helix"><br><sub><b>DNA helix</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/bangla.webp" alt="Bangla interface"><br><sub><b>Bangla interface</b></sub></td></tr>
</table>

## Architecture

```mermaid
flowchart LR
    W["Webcam"] --> T["MediaPipe hand landmarker<br/>(WASM, on-device)"]
    T --> G["Gesture detector<br/>normalised distances"]
    G --> C["Controls<br/>LERP smoothing, zoom bounds"]
    M["Mouse / touch / keys"] --> C
    C --> S["Three.js scene<br/>organ models · shaders · particles"]
    S --> H["HUD: telemetry, gesture status, inspector"]
    H --> A["AI assistant"]
    A -. "if running" .-> O["Ollama (local)"]
```

| File | Responsibility |
|---|---|
| `src/handTracking/handTracker.js` | MediaPipe hand landmarker on local WASM |
| `src/handTracking/gestureDetector.js` | Gesture rules on normalised landmark distances |
| `src/controls/dnaControls.js` | Rotation, zoom, inertia and smoothing |
| `src/models3d/` | Heart, brain, lungs, visceral, skeleton and DNA models |
| `src/components/AnatomyViewer.jsx`, `DNAViewer.jsx` | WebGL canvas, lighting, raycaster |
| `src/components/OrganTelemetryBar.jsx`, `GestureStatus.jsx`, `CameraFeed.jsx` | Telemetry, gesture HUD, webcam preview |
| `src/components/OrganAIChatbot.jsx`, `src/services/ollamaService.js` | AI chat drawer and prompt context |
| `src/i18n/translations.js` | English and Bangla strings |
| `public/models/`, `public/wasm/` | `hand_landmarker.task`, `dna.glb`, MediaPipe binaries |

## Request lifecycle

One frame, from hand to scene:

```mermaid
sequenceDiagram
    participant W as Webcam
    participant T as Hand tracker
    participant G as Gesture detector
    participant C as Controls
    participant S as Scene
    W->>T: video frame
    T->>G: 21 landmarks per hand
    G->>G: hand scale = wrist → middle knuckle
    G->>G: pinch if thumb–index / scale < 0.28
    G->>C: gesture + palm movement
    C->>C: target rotation; ease 0.12 per frame; inertia 0.92
    C->>S: rotation, zoom, freeze or reaction
    S-->>W: rendered at up to 60 FPS
```

## Gestures

| Gesture | Condition | Action |
|---|---|---|
| Open palm | 3 or more fingers extended (tip farther than 1.15 × the middle joint and 1.3 × the knuckle) | Rotate |
| Pinch | Thumb tip to index tip, divided by hand size, below 0.28 | Zoom in / out |
| Two hands | Both hands visible; change in palm distance | Scale |
| Fist | No fingers extended, thumb in | Freeze orientation |
| Point | Only the index finger extended | Raycast inspect |
| Peace ✌️ | Index and middle extended | Signature organ reaction |
| Thumbs up | Thumb up, others curled | Re-centre the camera |

Dividing by hand size keeps gestures working at any distance from the camera.

## Organ systems

| System | Model | Dynamics |
|---|---|---|
| Heart | Four chambers, aorta, vena cava, valves | Conduction from the SA node, systole and diastole, blood-flow particles |
| Brain | Cortex lobes, cerebellum, brainstem | Neural oscillations and synaptic firing shaders |
| Lungs | Trachea, bronchial tree, lobes, alveoli, diaphragm | Breathing cycle, O₂ and CO₂ particles |
| Visceral | Liver, gallbladder, stomach, intestines, kidneys | Digestion and filtration animations |
| DNA | 36 base pairs, backbone | A=T and G≡C pairing, helicase uncoiling |

## Results

| Check | Command | Result |
|---|---|---|
| Production build (12 Dec 2026) | `npm run build` | Pass |
| Unit tests (24 Dec 2026) | `npm test` | 109 pass: gesture detector, 3D controls, models and parts, labels, voice commands, quiz, Ollama streaming, translations |
| Lint (24 Dec 2026) | `npm run lint` | 0 errors |
| Live app | Open the Render URL | Heart, brain, lungs, visceral, DNA and Bangla views load |

CI (`.github/workflows/ci.yml`) runs the lint, the tests and the build on every push and pull request.

## Quick start

```bash
npm install
npm run dev        # allow the webcam for gestures
npm run build      # production build in dist/
npm test           # unit tests (Vitest)
npm run lint       # ESLint
```

Optional AI assistant: install Ollama and run `ollama run llama3.2:3b`; the dev server proxies `/api/ollama` to `http://127.0.0.1:11434`.

## Deploy

| Part | Service | Notes |
|---|---|---|
| App | Render static site | `npm run build`, publish `dist/`; MediaPipe model and WASM are served from `public/` |

## Reliability

| Layer | What it does |
|---|---|
| No webcam | Falls back to mouse drag, touch and keyboard |
| WASM | If the local binaries fail to load, the tracker falls back to public CDNs |
| AI | If Ollama is offline, the assistant answers from its built-in anatomy notes |
| Rendering | Shared materials and particle buffers keep the scene smooth on standard laptops |

## Limitations

- An educational visualisation, not a clinical tool; physiological values are illustrative.
- The AI assistant needs Ollama running locally for model answers.
- Gestures need decent light and one or two clearly visible hands.
- Voice control needs a browser with speech recognition, such as Chrome, Edge or Safari; the button is not shown in others.

## Security and privacy

- Webcam frames are processed in browser memory only; no video, images or landmarks are sent anywhere.
- The microphone is off until you press **Voice**. The browser does the speech recognition, and some, Chrome among them, send the sound to their own service for it.
- The AI assistant talks to a local Ollama server, not a cloud API.

## Credits

- Google MediaPipe (hand tracking), Three.js (rendering), Ollama (local models).
- Reference texts for anatomy and physiology: Gray's Anatomy; Guyton and Hall, Textbook of Medical Physiology.
- Open-source packages: React, Vite, Tailwind CSS, lucide-react.
- Original full write-up: [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md).
- License: the original write-up names MIT, but no LICENSE file has been added yet.

## Team

| Name | Role | GitHub |
|---|---|---|
| Tanmoy Chowdhury Turjo | Architecture, computer vision, 3D models, localisation | [@Turjo101365](https://github.com/Turjo101365) |

---

<p align="center"><sub>Part of <a href="https://github.com/Turjo101365">Tanmoy Chowdhury Turjo</a>’s portfolio · <a href="https://turjo-portfolio.onrender.com">turjo-portfolio.onrender.com</a></sub></p>

## Docker

GitHub Actions (`.github/workflows/docker-publish.yml`) builds the image on every push and pushes `<dockerhub-user>/dna` to Docker Hub from `main` and from `v*` tags.

```bash
docker run -p 8080:8080 <dockerhub-user>/dna      # then open http://localhost:8080
docker build -t dna .                              # build it yourself
```

The image serves the built site with nginx. The AI assistant has no Ollama proxy inside the container, so it uses its built-in offline answers; run `npm run dev` with Ollama for model answers.
