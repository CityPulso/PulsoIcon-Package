import { icon } from "../icon.js";

// Adapted from Tabler Icons "square-toggle-horizontal" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SquareToggleHorizontal = icon("SquareToggleHorizontal", "square-toggle-horizontal", {
  nodes: [
    ["path", { d: "M22 12h-20" }],
    ["path", { d: "M4 14v-8a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v8" }, { r: "fold", o: [12, 12] }],
    ["path", { d: "M18 20a2 2 0 0 0 2 -2" }, { r: "fade" }],
    ["path", { d: "M4 18a2 2 0 0 0 2 2" }, { r: "fade" }],
    ["path", { d: "M14 20l-4 0" }, { r: "fade" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.88 5L18.13 5L18.5 5.13L18.88 5.5L19 5.88L19 11L5 11L5 5.88L5.13 5.5L5.5 5.13Z" }, { r: "fold", o: [12, 12] }],
    ["path", { d: "M22 12h-20", fill: "none" }],
    ["path", { d: "M4 14v-8a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v8", fill: "none" }, { r: "fold", o: [12, 12] }],
    ["path", { d: "M18 20a2 2 0 0 0 2 -2", fill: "none" }, { r: "fade" }],
    ["path", { d: "M4 18a2 2 0 0 0 2 2", fill: "none" }, { r: "fade" }],
    ["path", { d: "M14 20l-4 0", fill: "none" }, { r: "fade" }],
  ],
});
