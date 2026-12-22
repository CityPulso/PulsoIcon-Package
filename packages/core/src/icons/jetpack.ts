import { icon } from "../icon.js";

// Adapted from Tabler Icons "jetpack" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Jetpack = icon("Jetpack", "jetpack", {
  svg: { r: "float", a: 1.5 },
  nodes: [
    ["path", { d: "M10 6a3 3 0 1 0 -6 0v7h6v-7" }],
    ["path", { d: "M14 13h6v-7a3 3 0 0 0 -6 0v7" }],
    ["path", { d: "M5 16c0 2.333 .667 4 2 5c1.333 -1 2 -2.667 2 -5" }, { r: "flicker" }],
    ["path", { d: "M15 16c0 2.333 .667 4 2 5c1.333 -1 2 -2.667 2 -5" }, { r: "flicker", d: 0.1 }],
    ["path", { d: "M10 8h4" }],
    ["path", { d: "M10 11h4" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 4L8.13 4.38L8.63 4.88L8.88 5.38L8.88 5.88L9 6L9 12L5 12L5 6L5.13 5.88L5.13 5.38L5.38 4.88L5.88 4.38Z" }],
    ["path", { d: "M17 4L18.13 4.38L18.63 4.88L18.88 5.38L18.88 5.88L19 6L19 12L15 12L15 6L15.13 5.88L15.13 5.38L15.38 4.88L15.88 4.38Z" }],
    ["path", { d: "M10 6a3 3 0 1 0 -6 0v7h6v-7", fill: "none" }],
    ["path", { d: "M14 13h6v-7a3 3 0 0 0 -6 0v7", fill: "none" }],
    ["path", { d: "M5 16c0 2.333 .667 4 2 5c1.333 -1 2 -2.667 2 -5", fill: "none" }, { r: "flicker" }],
    ["path", { d: "M15 16c0 2.333 .667 4 2 5c1.333 -1 2 -2.667 2 -5", fill: "none" }, { r: "flicker", d: 0.1 }],
    ["path", { d: "M10 8h4", fill: "none" }],
    ["path", { d: "M10 11h4", fill: "none" }],
  ],
});
