import { icon } from "../icon.js";

// Adapted from Tabler Icons "layers-intersect-2" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LayersIntersect2 = icon("LayersIntersect2", "layers-intersect-2", {
  nodes: [
    ["path", { d: "M8 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" }, { r: "slide", x: 0.7, y: -0.7, a: 1, o: [14, 10] }],
    ["path", { d: "M4 10a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" }, { r: "slide", x: -0.7, y: 0.7, a: 1, o: [10, 14] }],
    ["path", { d: "M9 15l6 -6" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M9.88 5L18.13 5L18.5 5.13L18.88 5.5L19 5.88L19 14.13L18.88 14.5L18.5 14.88L18.13 15L17 15L17 9.38L16.38 8.13L15.5 7.38L14.63 7L9 7L9 5.88L9.13 5.5L9.5 5.13Z" },
      { r: "slide", x: 0.7, y: -0.7, a: 1, o: [14, 10] },
    ],
    [
      "path",
      { d: "M5.88 9L7 9L7 14.63L7.63 15.88L8.5 16.63L9.38 17L15 17L15 18.13L14.88 18.5L14.5 18.88L14.13 19L5.88 19L5.5 18.88L5.13 18.5L5 18.13L5 9.88L5.13 9.5L5.5 9.13Z" },
      { r: "slide", x: -0.7, y: 0.7, a: 1, o: [10, 14] },
    ],
    ["path", { d: "M9 9L13.63 9L9 13.63Z" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M15 10.38L15 15L10.38 15Z" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M8 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8", fill: "none" }, { r: "slide", x: 0.7, y: -0.7, a: 1, o: [14, 10] }],
    ["path", { d: "M15.75 16L10 16L9.23 15.85L8.59 15.41L8.15 14.77L8 14L8 8.25" }, { r: "slide", x: 0.7, y: -0.7, a: 1, o: [14, 10] }, "cut"],
    ["path", { d: "M4 10a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8", fill: "none" }, { r: "slide", x: -0.7, y: 0.7, a: 1, o: [10, 14] }],
    ["path", { d: "M8.25 8L14 8L14.77 8.15L15.41 8.59L15.85 9.23L16 10L16 15.75" }, { r: "slide", x: -0.7, y: 0.7, a: 1, o: [10, 14] }, "cut"],
    ["path", { d: "M9 15l6 -6" }, { r: "draw", d: 0.2 }, "cut"],
  ],
});
