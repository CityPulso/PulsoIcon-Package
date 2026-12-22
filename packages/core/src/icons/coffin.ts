import { icon } from "../icon.js";

// Adapted from Tabler Icons "coffin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Coffin = icon("Coffin", "coffin", {
  nodes: [
    ["path", { d: "M7 3l-2 6l2 12h6l2 -12l-2 -6l-6 0" }],
    ["path", { d: "M10 7v5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M8 9h4" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M13 21h4l2 -12l-2 -6h-4" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.75 4L12.25 4L14 9.13L13.88 9.25L13.63 11.38L13.38 12.13L13.38 12.75L13.25 12.88L13.25 13.5L13 14.38L13 15.13L12.88 15.25L12.88 15.88L12.75 16L12.75 16.63L12.63 16.75L12.63 17.38L12.38 18.13L12.13 20L7.88 20L7.63 18.13L7.38 17.38L7.38 16.75L7.25 16.63L7.25 16L7.13 15.88L7.13 15.25L7 15.13L7 14.38L6.88 14.25L6.63 12.13L6.5 12L6.13 9.25L6 9.13Z",
      },
    ],
    [
      "path",
      {
        d: "M14.38 4L16.25 4L18 9.13L17.88 9.25L17.63 11.38L17.38 12.13L17.38 12.75L17.25 12.88L17.25 13.5L17 14.38L17 15.13L16.88 15.25L16.88 15.88L16.75 16L16.75 16.63L16.63 16.75L16.63 17.38L16.38 18.13L16.13 20L14.25 20L14.25 19.38L14.38 19.25L14.38 18.63L14.63 17.88L15.38 12.63L15.5 12.5L15.88 9.75L16 9.63L16 8.63Z",
      },
    ],
    ["path", { d: "M7 3l-2 6l2 12h6l2 -12l-2 -6l-6 0", fill: "none" }],
    ["path", { d: "M13.08 20.51L15 9L13.23 3.69" }, undefined, "cut"],
    ["path", { d: "M10 7v5" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M8 9h4" }, { r: "draw", d: 0.25 }, "cut"],
    ["path", { d: "M13 21h4l2 -12l-2 -6h-4", fill: "none" }],
  ],
});
