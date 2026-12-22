import { icon } from "../icon.js";

// Adapted from Tabler Icons "school-pin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SchoolPin = icon("SchoolPin", "school-pin", {
  nodes: [
    ["path", { d: "M22 9l-10 -4l-10 4l10 4l10 -4v2.673" }],
    ["path", { d: "M6 10.6v5.4c0 1.657 2.686 3 6 3c.024 0 .048 0 .072 0" }],
    ["path", { d: "M18 11.072v-.472" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.88 6.13L13.13 6.5L15.63 7.63L16.25 7.75L16.88 8.13L19.38 9L18.13 9.38L17.5 9.75L16.88 9.88L16.25 10.25L15.63 10.38L15 10.75L12.5 11.63L12.13 11.88L10.88 11.5L8.38 10.38L7.75 10.25L7.13 9.88L4.63 9L5.88 8.63L6.5 8.25L7.13 8.13L7.75 7.75L8.38 7.63L9 7.25L11.5 6.38Z",
      },
    ],
    [
      "path",
      {
        d: "M18.63 16.13L19.38 16.13L20.13 16.38L20.63 17L20.88 17.63L20.88 18.5L20.63 19L20.25 19.63L19.13 20.63L18.88 20.63L17.75 19.63L17.13 18.5L17.13 17.63L17.38 17L17.88 16.38Z",
      },
      { r: "bounce", y: -1, a: 2 },
    ],
    ["path", { d: "M22 9l-10 -4l-10 4l10 4l10 -4v2.673", fill: "none" }],
    ["path", { d: "M6.32 10.73L6.77 10.91" }, undefined, "cut"],
    ["path", { d: "M6 10.6v5.4c0 1.657 2.686 3 6 3c.024 0 .048 0 .072 0", fill: "none" }],
    ["path", { d: "M18 11.072v-.472", fill: "none" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879", fill: "none" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }, "cut"],
  ],
});
