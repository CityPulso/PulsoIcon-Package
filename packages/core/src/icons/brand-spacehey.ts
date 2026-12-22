import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-spacehey" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandSpacehey = icon("BrandSpacehey", "brand-spacehey", {
  nodes: [
    ["path", { d: "M15 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "bounce", y: -1, a: 1.5 }],
    ["path", { d: "M14 20h6v-6a3 3 0 0 0 -6 0v6" }],
    ["path", { d: "M11 8v2.5a3.5 3.5 0 0 1 -3.5 3.5h-.5a3 3 0 0 1 0 -6h4" }, { r: "pop", d: 0.15, o: [8, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M7 9L10 9L10 10.75L9.75 11.63L8.63 12.75L7.75 13L6.38 12.88L5.88 12.63L5.38 12.13L5.13 11.63L5.13 11.13L5 11L5.38 9.88L5.88 9.38Z" },
      { r: "pop", d: 0.15, o: [8, 11] },
    ],
    ["path", { d: "M17 12L18.13 12.38L18.63 12.88L18.88 13.38L18.88 13.88L19 14L19 19L15 19L15 14L15.13 13.88L15.13 13.38L15.38 12.88L15.88 12.38Z" }],
    ["path", { d: "M15 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "bounce", y: -1, a: 1.5 }],
    ["path", { d: "M14 20h6v-6a3 3 0 0 0 -6 0v6", fill: "none" }],
    ["path", { d: "M11 8v2.5a3.5 3.5 0 0 1 -3.5 3.5h-.5a3 3 0 0 1 0 -6h4", fill: "none" }, { r: "pop", d: 0.15, o: [8, 11] }],
  ],
});
