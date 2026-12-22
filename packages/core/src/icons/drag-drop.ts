import { icon } from "../icon.js";

// Adapted from Tabler Icons "drag-drop" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DragDrop = icon("DragDrop", "drag-drop", {
  nodes: [
    ["path", { d: "M19 11v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2" }, { r: "slide", x: 1, y: 1, a: 1.5 }],
    ["path", { d: "M13 13l9 3l-4 2l-2 4l-3 -9" }, { r: "slide", x: 1, y: 1, a: 1.5 }],
    ["path", { d: "M3 3l0 .01" }],
    ["path", { d: "M7 3l0 .01" }],
    ["path", { d: "M11 3l0 .01" }],
    ["path", { d: "M15 3l0 .01" }],
    ["path", { d: "M3 7l0 .01" }],
    ["path", { d: "M3 11l0 .01" }],
    ["path", { d: "M3 15l0 .01" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M14.63 14.63L19.25 16.13L19.25 16.25L17.5 17.13L17.13 17.5L16.5 18.63L16.5 18.88L16.13 19.25Z" }, { r: "slide", x: 1, y: 1, a: 1.5 }],
    ["path", { d: "M19 11v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2", fill: "none" }, { r: "slide", x: 1, y: 1, a: 1.5 }],
    ["path", { d: "M13 13l9 3l-4 2l-2 4l-3 -9", fill: "none" }, { r: "slide", x: 1, y: 1, a: 1.5 }],
    ["path", { d: "M3 3l0 .01", fill: "none" }],
    ["path", { d: "M7 3l0 .01", fill: "none" }],
    ["path", { d: "M11 3l0 .01", fill: "none" }],
    ["path", { d: "M15 3l0 .01", fill: "none" }],
    ["path", { d: "M3 7l0 .01", fill: "none" }],
    ["path", { d: "M3 11l0 .01", fill: "none" }],
    ["path", { d: "M3 15l0 .01", fill: "none" }],
  ],
});
