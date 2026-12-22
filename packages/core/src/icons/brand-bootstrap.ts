import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-bootstrap" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandBootstrap = icon("BrandBootstrap", "brand-bootstrap", {
  nodes: [
    ["path", { d: "M2 12a2 2 0 0 0 2 -2v-4a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2" }, { r: "slide", x: 0, y: -1, a: 1 }],
    ["path", { d: "M2 12a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-4a2 2 0 0 1 2 -2" }, { r: "slide", x: 0, y: 1, a: 1 }],
    ["path", { d: "M9 16v-8h3.5a2 2 0 1 1 0 4h-3.5h4a2 2 0 1 1 0 4h-4" }, { r: "draw", d: 0.05 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.88 5L18.13 5L18.5 5.13L18.88 5.5L19 5.88L19 10.63L19.75 12L19 13.38L19 18.13L18.88 18.5L18.5 18.88L18.13 19L5.88 19L5.5 18.88L5.13 18.5L5 18.13L5 13.38L4.25 12L5 10.63L5 5.88L5.13 5.5L5.5 5.13Z",
      },
      { r: "draw", d: 0.05 },
    ],
    ["path", { d: "M10 9L12.5 9L12.88 9.13L13.38 9.63L13.5 10L13.38 10.38L13.13 10.75L12.5 11L10 11Z" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M10 13L13 13L13.63 13.25L14 14L13.75 14.63L13 15L10 15Z" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M2 12a2 2 0 0 0 2 -2v-4a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2", fill: "none" }, { r: "slide", x: 0, y: -1, a: 1 }],
    ["path", { d: "M2 12a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-4a2 2 0 0 1 2 -2", fill: "none" }, { r: "slide", x: 0, y: 1, a: 1 }],
    ["path", { d: "M9 16v-8h3.5a2 2 0 1 1 0 4h-3.5h4a2 2 0 1 1 0 4h-4" }, { r: "draw", d: 0.05 }, "cut"],
  ],
});
