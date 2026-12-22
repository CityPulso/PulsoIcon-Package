import { icon } from "../icon.js";

// Adapted from Tabler Icons "square-toggle" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SquareToggle = icon("SquareToggle", "square-toggle", {
  nodes: [
    ["path", { d: "M12 2l0 20" }],
    ["path", { d: "M14 20h-8a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h8" }, { r: "flip", o: [12, 12] }],
    ["path", { d: "M20 6a2 2 0 0 0 -2 -2" }, { r: "fade" }],
    ["path", { d: "M18 20a2 2 0 0 0 2 -2" }, { r: "fade" }],
    ["path", { d: "M20 10l0 4" }, { r: "fade" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.88 5L11 5L11 19L5.88 19L5.5 18.88L5.13 18.5L5 18.13L5 5.88L5.13 5.5L5.5 5.13Z" }, { r: "flip", o: [12, 12] }],
    ["path", { d: "M12 2l0 20", fill: "none" }],
    ["path", { d: "M14 20h-8a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h8", fill: "none" }, { r: "flip", o: [12, 12] }],
    ["path", { d: "M20 6a2 2 0 0 0 -2 -2", fill: "none" }, { r: "fade" }],
    ["path", { d: "M18 20a2 2 0 0 0 2 -2", fill: "none" }, { r: "fade" }],
    ["path", { d: "M20 10l0 4", fill: "none" }, { r: "fade" }],
  ],
});
