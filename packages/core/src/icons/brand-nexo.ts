import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-nexo" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandNexo = icon("BrandNexo", "brand-nexo", {
  nodes: [
    ["path", { d: "M17 3l5 3v12l-5 3l-10 -6v-6l10 6v-6l-5 -3l5 -3" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M12 6l-5 -3l-5 3v12l5 3l4.7 -3.13" }, { r: "slide", x: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.88 4.25L7.38 4.38L10.38 6.25L11 6.5L13.25 8L16 9.5L16 13.25L7.25 8L6.75 8L6.13 8.5L6 8.75L6 15.25L6.63 16L9.88 17.88L8.25 19L7.88 19.13L7.13 19.75L6.63 19.63L3.63 17.75L3 17.5L3 6.5L3.63 6.25Z",
      },
      { r: "slide", x: 1, a: 1.5 },
    ],
    [
      "path",
      {
        d: "M16.88 4.25L17.38 4.38L20.38 6.25L21 6.5L21 17.5L20.38 17.75L17.13 19.75L16.63 19.63L13.63 17.75L13 17.5L10.75 16L8 14.5L8 10.75L16.75 16L17.25 16L17.88 15.5L18 15.25L18 8.75L17.38 8L13.88 6Z",
      },
      { r: "slide", x: 1, a: 1.5 },
    ],
    ["path", { d: "M17 3l5 3v12l-5 3l-10 -6v-6l10 6v-6l-5 -3l5 -3", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M11.47 17.68L7 15L7 9L17 15L17 9L12.21 6.13" }, { r: "slide", x: 1, a: 1.5 }, "cut"],
    ["path", { d: "M12 6l-5 -3l-5 3v12l5 3l4.7 -3.13", fill: "none" }, { r: "slide", x: -1, a: 1.5 }],
  ],
});
