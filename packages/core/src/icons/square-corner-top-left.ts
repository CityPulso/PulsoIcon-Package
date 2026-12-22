import { icon } from "../icon.js";

// Adapted from Tabler Icons "square-corner-top-left" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SquareCornerTopLeft = icon("SquareCornerTopLeft", "square-corner-top-left", {
  nodes: [
    ["path", { d: "M3 17v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2v-14a2 2 0 0 0 -2 -2h-2" }],
    ["path", { d: "M4 13h2a1 1 0 0 0 1 -1v-4a1 1 0 0 1 1 -1h4a1 1 0 0 0 1 -1v-2a1 1 0 0 0 -1 -1h-7a2 2 0 0 0 -2 2v7a1 1 0 0 0 1 1" }, { r: "pulse", a: 0.1, o: [3, 3] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.88 4L12 4L12 6L7.5 6L6.75 6.38L6.38 6.75L6 7.5L6 12L4 12L4 4.88L4.13 4.5L4.5 4.13Z" }, { r: "pulse", a: 0.1, o: [3, 3] }],
    ["path", { d: "M3 17v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2v-14a2 2 0 0 0 -2 -2h-2", fill: "none" }],
    [
      "path",
      { d: "M4 13h2a1 1 0 0 0 1 -1v-4a1 1 0 0 1 1 -1h4a1 1 0 0 0 1 -1v-2a1 1 0 0 0 -1 -1h-7a2 2 0 0 0 -2 2v7a1 1 0 0 0 1 1", fill: "none" },
      { r: "pulse", a: 0.1, o: [3, 3] },
    ],
  ],
});
