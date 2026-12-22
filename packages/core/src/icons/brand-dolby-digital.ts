import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-dolby-digital" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandDolbyDigital = icon("BrandDolbyDigital", "brand-dolby-digital", {
  nodes: [
    ["path", { d: "M21 6v12h-.89c-3.34 0 -6.047 -2.686 -6.047 -6s2.707 -6 6.046 -6h.891" }, { r: "slide", x: 1, y: 0, a: 1.5 }],
    ["path", { d: "M3.063 6v12h.891c3.34 0 6.046 -2.686 6.046 -6s-2.707 -6 -6.046 -6h-.89" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M4.13 7L5.88 7.38L7 8L8.13 9.13L8.63 10.13L8.88 11.5L9 11.63L9 12.38L8.88 12.5L8.75 13.5L8.13 14.88L6.63 16.25L5.5 16.75L4.38 16.88L4.25 17L4.13 17Z" },
      { r: "slide", x: -1, y: 0, a: 1.5 },
    ],
    [
      "path",
      { d: "M19.75 7L20 7L20 17L18.13 16.63L16.63 15.63L15.88 14.75L15.13 13L15.13 11L15.88 9.25L17.25 7.88L17.88 7.63L18.13 7.38L18.5 7.38L19 7.13L19.63 7.13Z" },
      { r: "slide", x: 1, y: 0, a: 1.5 },
    ],
    ["path", { d: "M21 6v12h-.89c-3.34 0 -6.047 -2.686 -6.047 -6s2.707 -6 6.046 -6h.891", fill: "none" }, { r: "slide", x: 1, y: 0, a: 1.5 }],
    ["path", { d: "M3.063 6v12h.891c3.34 0 6.046 -2.686 6.046 -6s-2.707 -6 -6.046 -6h-.89", fill: "none" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
  ],
});
