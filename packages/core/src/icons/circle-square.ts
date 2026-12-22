import { icon } from "../icon.js";

// Adapted from Tabler Icons "circle-square" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircleSquare = icon("CircleSquare", "circle-square", {
  nodes: [
    ["path", { d: "M3 9.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0" }, { r: "slide", d: 0, x: -1, y: -1, a: 1.5 }],
    ["path", { d: "M10 12a2 2 0 0 1 2 -2h7a2 2 0 0 1 2 2v7a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2l0 -7" }, { r: "slide", d: 0, x: 1, y: 1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9.5 4L9.63 4.13L11.38 4.38L13.38 5.63L14.63 7.63L14.88 9L11.38 9L10.13 9.63L9.38 10.5L9 11.38L9 14.88L8.88 14.88L8.75 14.75L7.63 14.63L5.63 13.38L4.38 11.38L4.38 10.88L4 9.5L4.13 9.38L4.38 7.63L5.63 5.63L7.63 4.38L8.13 4.38Z",
      },
      { r: "slide", d: 0, x: -1, y: -1, a: 1.5 },
    ],
    ["path", { d: "M11.88 11L14.63 11L14.63 11.38L13.38 13.38L12.13 14.25L11.38 14.63L11 14.63L11 11.88L11.13 11.5L11.5 11.13Z" }, { r: "slide", d: 0, x: 1, y: 1, a: 1.5 }],
    [
      "path",
      {
        d: "M16.75 11L19.13 11L19.5 11.13L19.88 11.5L20 11.88L20 19.13L19.88 19.5L19.5 19.88L19.13 20L11.88 20L11.5 19.88L11.13 19.5L11 19.13L11 16.75L12.38 16.5L14.63 15L16.38 12.63Z",
      },
      { r: "slide", d: 0, x: 1, y: 1, a: 1.5 },
    ],
    ["path", { d: "M3 9.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0", fill: "none" }, { r: "slide", d: 0, x: -1, y: -1, a: 1.5 }],
    ["path", { d: "M10.18 15.87L11.99 15.51L14.1 14.1L15.51 11.99L15.87 10.18" }, { r: "slide", d: 0, x: -1, y: -1, a: 1.5 }, "cut"],
    ["path", { d: "M10 12a2 2 0 0 1 2 -2h7a2 2 0 0 1 2 2v7a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2l0 -7", fill: "none" }, { r: "slide", d: 0, x: 1, y: 1, a: 1.5 }],
    ["path", { d: "M10 12L10.1 11.42L10.34 10.89L10.59 10.59L11.23 10.15L12 10L15.5 10" }, { r: "slide", d: 0, x: 1, y: 1, a: 1.5 }, "cut"],
    ["path", { d: "M10 15.5L10 12" }, { r: "slide", d: 0, x: 1, y: 1, a: 1.5 }, "cut"],
  ],
});
