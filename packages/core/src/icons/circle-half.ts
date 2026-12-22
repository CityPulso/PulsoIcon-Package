import { icon } from "../icon.js";

// Adapted from Tabler Icons "circle-half" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircleHalf = icon("CircleHalf", "circle-half", {
  nodes: [
    ["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" }, { r: "flip", d: 0, o: [12, 12] }],
    ["path", { d: "M12 3v18" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10.75 4.25L11 4.25L11 19.75L9 19.38L7.75 18.63L7 18L6.63 17.88L6.13 17.38L6 17L5.38 16.25L4.63 15L4.13 12.13L4 12L4.13 11.88L4.63 9L5.38 7.75L6 7L6.13 6.63L6.63 6.13L7 6L8.75 4.75L9.5 4.5L10.63 4.38Z",
      },
      { r: "flip", d: 0, o: [12, 12] },
    ],
    [
      "path",
      {
        d: "M13 4.25L15 4.63L16.25 5.38L17 6L17.38 6.13L17.88 6.63L18 7L18.63 7.75L19.38 9L19.88 11.88L20 12L19.88 12.13L19.38 15L18.63 16.25L18 17L17.88 17.38L17.38 17.88L17 18L15.25 19.25L14.5 19.5L13.38 19.63L13.25 19.75L13 19.75Z",
      },
      { r: "flip", d: 0, o: [12, 12] },
    ],
    ["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", fill: "none" }, { r: "flip", d: 0, o: [12, 12] }],
    ["path", { d: "M12 3v18" }, undefined, "cut"],
  ],
});
