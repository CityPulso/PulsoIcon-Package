import { icon } from "../icon.js";

// Adapted from Tabler Icons "map-search" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MapSearch = icon("MapSearch", "map-search", {
  nodes: [
    ["path", { d: "M11 18l-2 -1l-6 3v-13l6 -3l6 3l6 -3v7.5" }],
    ["path", { d: "M9 4v13" }],
    ["path", { d: "M15 7v5" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", d: 0.1, a: 14, o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8" }, { r: "tilt", d: 0.1, a: 14, o: [18, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8 5.63L8 16.38L4 18.38L4 7.63Z" }],
    [
      "path",
      { d: "M18 16L19.13 16.38L19.63 16.88L20 18L19.63 19.13L19.13 19.63L18 20L16.88 19.63L16.38 19.13L16 18L16.38 16.88L16.88 16.38Z" },
      { r: "tilt", d: 0.1, a: 14, o: [18, 18] },
    ],
    ["path", { d: "M11 18l-2 -1l-6 3v-13l6 -3l6 3l6 -3v7.5", fill: "none" }],
    ["path", { d: "M9 4v13", fill: "none" }],
    ["path", { d: "M15 7v5", fill: "none" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "tilt", d: 0.1, a: 14, o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8", fill: "none" }, { r: "tilt", d: 0.1, a: 14, o: [18, 18] }],
  ],
});
