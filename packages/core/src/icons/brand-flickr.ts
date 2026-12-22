import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-flickr" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandFlickr = icon("BrandFlickr", "brand-flickr", {
  nodes: [
    ["path", { d: "M4 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "slide", x: 1, y: 0, a: 1.5 }],
    ["path", { d: "M14 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 10L8.13 10.38L8.63 10.88L9 12L8.63 13.13L8.13 13.63L7 14L5.88 13.63L5.38 13.13L5 12L5.38 10.88L5.88 10.38Z" }, { r: "slide", x: 1, y: 0, a: 1.5 }],
    [
      "path",
      { d: "M17 10L18.13 10.38L18.63 10.88L19 12L18.63 13.13L18.13 13.63L17 14L15.88 13.63L15.38 13.13L15 12L15.38 10.88L15.88 10.38Z" },
      { r: "slide", x: -1, y: 0, a: 1.5 },
    ],
    ["path", { d: "M4 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "slide", x: 1, y: 0, a: 1.5 }],
    ["path", { d: "M14 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
  ],
});
