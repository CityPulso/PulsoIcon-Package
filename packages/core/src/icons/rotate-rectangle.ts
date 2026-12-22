import { icon } from "../icon.js";

// Adapted from Tabler Icons "rotate-rectangle" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const RotateRectangle = icon("RotateRectangle", "rotate-rectangle", {
  nodes: [
    [
      "path",
      { d: "M10.09 4.01l.496 -.495a2 2 0 0 1 2.828 0l7.071 7.07a2 2 0 0 1 0 2.83l-7.07 7.07a2 2 0 0 1 -2.83 0l-7.07 -7.07a2 2 0 0 1 0 -2.83l3.535 -3.535h-3.988" },
      { r: "turn", a: -30, o: [12, 12] },
    ],
    ["path", { d: "M7.05 11.038v-3.988" }, { r: "turn", a: -30, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.63 4L12.38 4L12.75 4.25L20 11.63L20 12.38L19.88 12.63L12.38 20L11.63 20L11.38 19.88L4 12.38L4 11.63L4.13 11.38L6 9.5L6 11.25L6.5 11.88L7.25 12L8 11.25L8 6.75L7.25 6L6.13 6L6.38 6L7.25 5.5L8.38 5.13L9.25 4.63L9.88 5L10.38 5Z",
      },
      { r: "turn", a: -30, o: [12, 12] },
    ],
    [
      "path",
      { d: "M10.09 4.01l.496 -.495a2 2 0 0 1 2.828 0l7.071 7.07a2 2 0 0 1 0 2.83l-7.07 7.07a2 2 0 0 1 -2.83 0l-7.07 -7.07a2 2 0 0 1 0 -2.83l3.535 -3.535h-3.988", fill: "none" },
      { r: "turn", a: -30, o: [12, 12] },
    ],
    ["path", { d: "M7.05 11.038v-3.988" }, { r: "turn", a: -30, o: [12, 12] }, "cut"],
  ],
});
