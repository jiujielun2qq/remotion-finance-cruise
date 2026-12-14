# Cruise · Remotion

[Motion Face reference](https://motionface.cc/?recording=029698a2-50d4-4a4e-be7f-25eb67f76d90)

720 × 1280 · 60 fps · 360 frames · H.264 · silent

Use Node.js 22 and npm. Run these commands from the repository root.

```sh
npm ci
npm run check
npm start
npm run render
```

The render is written to `out/Cruise.mp4`. Stop Studio before rendering if running in the same terminal.

Scene.tsx paints a financial dashboard on a moving canvas. Edit the camera stops and sample figures there. Lens.tsx curves the projected plane. The typeface falls back to Arial or the local sans-serif font.

Original implementation for motion study. No reference footage or remote assets are needed. Remotion is subject to its own [license](https://www.remotion.dev/license).
