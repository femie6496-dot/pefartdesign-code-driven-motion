# PEFARTDESIGN — Code-Driven Motion Ad

An original JavaScript + HTML5 Canvas motion-graphics sample.

## What it renders
A 16:9 fashion-inspired promotional spot featuring a custom-drawn apparel silhouette, kinetic headline typography, animated text and feature overlays, and a PEFARTDESIGN end card. The animation is generated with Canvas drawing code, not an embedded video.

## Parameters and motion
Edit the `CONFIG` object in `motion.js`:
- `brand`, `headline`, `secondLine`, `descriptor`: copy displayed in the ad
- `accent`: highlight colour
- `duration`: animation length in seconds
- `fps`: recording frame rate

Timeline functions in `motion.js` control text entrances/exits, opacity, position, silhouette scale/rotation, overlays and end-card timing.

## Preview and export
1. Open `index.html` in Chrome or Edge.
2. Click **Replay animation** to preview.
3. Click **Render & export video** to download a WebM video. The page records the Canvas stream with `captureStream()` and `MediaRecorder`.

Optional MP4 conversion using FFmpeg:
`ffmpeg -i pefartdesign-motion-ad.webm -c:v libx264 -pix_fmt yuv420p -movflags +faststart pefartdesign-motion-ad.mp4`

## Files
- `index.html` — preview page and controls
- `motion.js` — animation drawing and browser video export code

## Important
This is a starter project prepared for Awelewa Emmanuel / PEFARTDESIGN. Review and customize the source, run it, and verify the exported video before publishing it to a public GitHub repository or submitting it to Mercor. Do not describe it as previously shipped client work; present it as a new code-driven motion sample.
