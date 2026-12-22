import { icon } from "../icon.js";

// Adapted from Tabler Icons "brain-ai" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrainAi = icon("BrainAi", "brain-ai", {
  nodes: [
    ["path", { d: "M8.5 13c.907 0 1.733 .345 2.355 .911" }],
    ["path", { d: "M10 20.663c-.455 .216 -.963 .337 -1.5 .337c-1.933 0 -3.5 -1.567 -3.5 -3.5v-1.8" }],
    ["path", { d: "M20.67 11.013c-.559 -1.19 -1.768 -2.013 -3.17 -2.013h-.5" }],
    ["path", { d: "M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0" }],
    ["path", { d: "M6.5 16a3.5 3.5 0 0 1 0 -7h.5" }],
    ["path", { d: "M5 9.3v-2.8c0 -1.933 1.567 -3.5 3.5 -3.5c1.933 0 3.5 1.567 3.5 3.5v6.028" }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M14 19h4" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M21 15v6" }, { r: "draw", d: 0.3 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M16 16L16.75 16.38L17 17L17 18L15 18L15 17L15.13 16.63L15.38 16.25Z" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M8.5 13c.907 0 1.733 .345 2.355 .911", fill: "none" }],
    ["path", { d: "M10 20.663c-.455 .216 -.963 .337 -1.5 .337c-1.933 0 -3.5 -1.567 -3.5 -3.5v-1.8", fill: "none" }],
    ["path", { d: "M20.67 11.013c-.559 -1.19 -1.768 -2.013 -3.17 -2.013h-.5", fill: "none" }],
    ["path", { d: "M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0", fill: "none" }],
    ["path", { d: "M6.5 16a3.5 3.5 0 0 1 0 -7h.5", fill: "none" }],
    ["path", { d: "M5 9.3v-2.8c0 -1.933 1.567 -3.5 3.5 -3.5c1.933 0 3.5 1.567 3.5 3.5v6.028", fill: "none" }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M14 19h4", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M21 15v6", fill: "none" }, { r: "draw", d: 0.3 }],
  ],
});
