import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-parsinta" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandParsinta = icon("BrandParsinta", "brand-parsinta", {
  nodes: [
    ["path", { d: "M12 3a9 9 0 1 0 9 9" }],
    ["path", { d: "M21 12a9 9 0 0 0 -9 -9" }, { r: "draw" }],
    ["path", { d: "M10 9v6l5 -3l-5 -3" }, { r: "press", d: 0.2, o: [11.7, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12.13 4L12.5 4.13L13.5 4.13L14.38 4.5L15.13 4.63L15.63 5L16.13 5.13L17.13 5.88L18.63 7.5L19.38 8.88L19.5 9.63L19.88 10.5L19.88 11.5L20 11.88L19 14.88L19 15.25L18.75 15.63L18.63 16.38L16 18.63L15 19.38L10.38 19.75L6.75 17.88L6.13 17.25L4.25 13.63L4.5 10.13L4.63 10L4.63 9L7.63 5.38L8.38 5.25L8.75 5L9.13 5Z",
      },
    ],
    ["path", { d: "M11 10.75L13.13 12L11 13.25Z" }, { r: "press", d: 0.2, o: [11.7, 12] }],
    ["path", { d: "M12 3a9 9 0 1 0 9 9", fill: "none" }],
    ["path", { d: "M21 12a9 9 0 0 0 -9 -9", fill: "none" }, { r: "draw" }],
    ["path", { d: "M10 9v6l5 -3l-5 -3" }, { r: "press", d: 0.2, o: [11.7, 12] }, "cut"],
  ],
});
