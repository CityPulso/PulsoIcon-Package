import { icon } from "../icon.js";

// Adapted from Tabler Icons "ribbon-health" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const RibbonHealth = icon("RibbonHealth", "ribbon-health", {
  nodes: [
    [
      "path",
      {
        d: "M7 21s9.286 -9.841 9.286 -13.841a3.864 3.864 0 0 0 -1.182 -3.008a4.13 4.13 0 0 0 -3.104 -1.144a4.13 4.13 0 0 0 -3.104 1.143a3.864 3.864 0 0 0 -1.182 3.01c0 4 9.286 13.84 9.286 13.84",
      },
      { r: "draw" },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.38 4L12.63 4L13.75 4.38L14.88 5.38L15.25 6.38L15.25 7.25L15.13 7.38L14.88 8.75L13.88 10.75L13.5 11.13L12 13.5L10.5 11.13L10.13 10.75L9.13 8.75L8.88 7.38L8.75 7.25L8.75 6.38L9.13 5.38L10.25 4.38Z",
      },
      { r: "draw" },
    ],
    [
      "path",
      {
        d: "M7 21s9.286 -9.841 9.286 -13.841a3.864 3.864 0 0 0 -1.182 -3.008a4.13 4.13 0 0 0 -3.104 -1.144a4.13 4.13 0 0 0 -3.104 1.143a3.864 3.864 0 0 0 -1.182 3.01c0 4 9.286 13.84 9.286 13.84",
        fill: "none",
      },
      { r: "draw" },
    ],
  ],
});
