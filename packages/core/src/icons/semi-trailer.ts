import { icon } from "../icon.js";

// Adapted from Tabler Icons "semi-trailer" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SemiTrailer = icon("SemiTrailer", "semi-trailer", {
  nodes: [
    ["path", { d: "M4 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "roll", x: 1, a: 1.5, o: [6, 17] }],
    ["path", { d: "M10 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "roll", x: 1, a: 1.5, o: [12, 17] }],
    ["path", { d: "M4 17h-2v-10a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v5a2 2 0 0 1 -2 2h-3l-3 3" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M8 17h2" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M20 14v5m-.5 0h1" }, { r: "slide", x: 1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M3.88 6L20.13 6L20.5 6.13L20.88 6.5L21 6.88L21 12.13L20.88 12.5L20.5 12.88L20.13 13L16.75 13L14.38 15.25L13.88 14.63L13 14.13L12.63 14.13L12.5 14L11 14.13L10.13 14.63L9.63 15.13L9.13 16L8.88 16L8.38 15.13L7.5 14.38L6.5 14L5.5 14L5.38 14.13L5 14.13L4.13 14.63L3.63 15.13L3.25 15.88L3 16L3 6.88L3.13 6.5L3.5 6.13Z",
      },
      { r: "slide", x: 1, a: 1.5 },
    ],
    ["path", { d: "M4 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }, { r: "roll", x: 1, a: 1.5, o: [6, 17] }],
    ["path", { d: "M10 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }, { r: "roll", x: 1, a: 1.5, o: [12, 17] }],
    ["path", { d: "M4 17h-2v-10a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v5a2 2 0 0 1 -2 2h-3l-3 3", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M8 17h2", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M20 14v5m-.5 0h1", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
  ],
});
