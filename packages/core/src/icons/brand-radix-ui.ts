import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-radix-ui" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandRadixUi = icon("BrandRadixUi", "brand-radix-ui", {
  nodes: [
    ["path", { d: "M14 5.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0" }, { r: "bounce", y: -1, a: 1.5 }],
    ["path", { d: "M6 3h5v5h-5l0 -5" }, { r: "pop", d: 0.1, o: [8.5, 5.5] }],
    ["path", { d: "M11 11v10a5 5 0 0 1 -.217 -9.995l.217 -.005" }, { r: "pop", d: 0.2, o: [9, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 4L10 4L10 7L7 7Z" }, { r: "pop", d: 0.1, o: [8.5, 5.5] }],
    ["path", { d: "M16.5 4L17.5 4.38L18 5.5L17.63 6.5L16.5 7L15.5 6.63L15 5.5L15.38 4.5Z" }, { r: "bounce", y: -1, a: 1.5 }],
    [
      "path",
      { d: "M9.88 12.25L10 12.25L10 19.75L9.38 19.63L8.13 18.75L7.38 17.63L7.38 17.25L7 16.13L7.13 16L7.13 15.38L7.25 15.25L7.38 14.38L7.88 13.75L8 13.38L9.13 12.5Z" },
      { r: "pop", d: 0.2, o: [9, 16] },
    ],
    ["path", { d: "M14 5.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0", fill: "none" }, { r: "bounce", y: -1, a: 1.5 }],
    ["path", { d: "M6 3h5v5h-5l0 -5", fill: "none" }, { r: "pop", d: 0.1, o: [8.5, 5.5] }],
    ["path", { d: "M11 11v10a5 5 0 0 1 -.217 -9.995l.217 -.005", fill: "none" }, { r: "pop", d: 0.2, o: [9, 16] }],
  ],
});
