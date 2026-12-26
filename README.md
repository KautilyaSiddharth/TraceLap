# TraceLab — See motion. Measure reality.

**Turn an ordinary phone video into an interactive motion path, speed chart and measurement dataset.** No sensors, accounts, uploads, API keys or installation required.

[▶ Try the live TraceLab demo](https://tracelab-motion.autumnturtle8.chatgpt.site)

## What it does

- Tracks a visible, textured object across video frames and draws its trajectory.
- Measures path length and peak speed, with optional calibration against a known physical distance.
- Displays horizontal displacement, vertical displacement and speed over time; click a graph to scrub the video.
- Exports CSV data and PNG charts for lab reports, presentations and further analysis.
- Includes an interactive simulated pendulum so you can try it without uploading a video.

## Real-world applications

| Experiment | What you can measure |
| --- | --- |
| Sports practice | Compare two ball or skateboard runs. |
| School physics | Study a pendulum, a rolling cart, or a vibrating model building. |
| Everyday mechanics | Investigate repeatable movement and vibration. |

## Quick start

1. Open the live demo or serve the app locally.
2. Choose a video (or use the built-in pendulum).
3. Pick a high-contrast tracking target. Optional: mark two points with a known distance in the plane of motion.
4. Select **Analyze motion**, then explore the trajectory and graphs or export your results.

## Run locally

```sh
python3 -m http.server --directory dist 8000
```

Open `http://localhost:8000` in a modern browser. The application is dependency-free: vanilla JavaScript, HTML, CSS and Canvas.

## How it works

TraceLab uses hierarchical image-patch matching with a velocity predictor to estimate the target position in successive frames. Video processing and exports happen on your device via local object URLs and Canvas. No media is uploaded.

**Limitations:** Use a stationary camera, a visible textured target, and a reference distance in the same plane. Perspective, blur, occlusion, and fast motion can introduce errors. The match score is a heuristic, not a probability. Analysis is limited to the selected 8–30 seconds and measurements are educational estimates, not professional instrumentation.

## Project structure

```text
TraceLab/
├── dist/
│   ├── index.html   # Workspace interface
│   ├── style.css    # Responsive styling
│   ├── app.js       # Video, calibration, graphs and exports
│   └── tracker.js   # Tracking and motion metrics
├── tests.mjs        # Deterministic tracker and metric tests
├── package.json
└── README.md
```

## Test

```sh
npm test
```

Tests verify patch tracking and calibrated motion metrics.
