import { icon } from "../icon.js";

// Adapted from Tabler Icons "squares" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Squares = icon("Squares", "squares", {
  nodes: [
    ["path", { d: "M8 10a2 2 0 0 1 2 -2h9a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-9a2 2 0 0 1 -2 -2l0 -9" }, { r: "slide", x: 1, y: 1, a: 1 }],
    ["path", { d: "M16 8v-3a2 2 0 0 0 -2 -2h-9a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h3" }, { r: "slide", x: -1, y: -1, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M4.88 4L14.13 4L14.5 4.13L14.88 4.5L15 4.88L15 7L9.38 7L8.5 7.38L7.63 8.13L7 9.38L7 15L4.88 15L4.5 14.88L4.13 14.5L4 14.13L4 4.88L4.13 4.5L4.5 4.13Z" },
      { r: "slide", x: -1, y: -1, a: 1 },
    ],
    [
      "path",
      { d: "M9.88 9L19.13 9L19.5 9.13L19.88 9.5L20 9.88L20 19.13L19.88 19.5L19.5 19.88L19.13 20L9.88 20L9.5 19.88L9.13 19.5L9 19.13L9 9.88L9.13 9.5L9.5 9.13Z" },
      { r: "slide", x: 1, y: 1, a: 1 },
    ],
    ["path", { d: "M8 10a2 2 0 0 1 2 -2h9a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-9a2 2 0 0 1 -2 -2l0 -9", fill: "none" }, { r: "slide", x: 1, y: 1, a: 1 }],
    ["path", { d: "M8 10L8.15 9.23L8.46 8.74L8.89 8.34L9.61 8.04L16 8" }, { r: "slide", x: 1, y: 1, a: 1 }, "cut"],
    ["path", { d: "M8 16L8 10" }, { r: "slide", x: 1, y: 1, a: 1 }, "cut"],
    ["path", { d: "M16 8v-3a2 2 0 0 0 -2 -2h-9a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h3", fill: "none" }, { r: "slide", x: -1, y: -1, a: 1 }],
  ],
});
