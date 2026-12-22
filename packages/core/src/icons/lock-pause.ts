import { icon } from "../icon.js";

// Adapted from Tabler Icons "lock-pause" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LockPause = icon("LockPause", "lock-pause", {
  nodes: [
    ["path", { d: "M13 21h-6a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v.5" }],
    ["path", { d: "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }],
    ["path", { d: "M17 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 4L12.13 4.13L13.13 4.25L14.13 4.88L14.75 5.88L14.88 6.88L15 7L15 10L9 10L9 7L9.13 6.88L9.25 5.88L9.88 4.88L10.88 4.25L11.88 4.13Z" }],
    ["path", { d: "M13 21h-6a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v.5", fill: "none" }],
    ["path", { d: "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0", fill: "none" }],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4", fill: "none" }],
    ["path", { d: "M17 17v5", fill: "none" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5", fill: "none" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
});
