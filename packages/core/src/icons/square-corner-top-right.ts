import { icon } from "../icon.js";

// Adapted from Tabler Icons "square-corner-top-right" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SquareCornerTopRight = icon("SquareCornerTopRight", "square-corner-top-right", {
  nodes: [
    ["path", { d: "M21 17v2a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h2" }],
    ["path", { d: "M20 13h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 0 -1 -1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1h7a2 2 0 0 1 2 2v7a1 1 0 0 1 -1 1" }, { r: "pulse", a: 0.1, o: [21, 3] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 4L19.13 4L19.5 4.13L19.88 4.5L20 4.88L20 12L18 12L18 7.5L17.63 6.75L17.25 6.38L16.5 6L12 6Z" }, { r: "pulse", a: 0.1, o: [21, 3] }],
    ["path", { d: "M21 17v2a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h2", fill: "none" }],
    [
      "path",
      { d: "M20 13h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 0 -1 -1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1h7a2 2 0 0 1 2 2v7a1 1 0 0 1 -1 1", fill: "none" },
      { r: "pulse", a: 0.1, o: [21, 3] },
    ],
  ],
});
