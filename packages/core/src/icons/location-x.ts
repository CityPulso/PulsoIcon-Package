import { icon } from "../icon.js";

// Adapted from Tabler Icons "location-x" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LocationX = icon("LocationX", "location-x", {
  nodes: [
    ["path", { d: "M13.5 21l-.224 -.448l-3.276 -6.552l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-3.622 10.03" }],
    ["path", { d: "M22 22l-5 -5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M17 22l5 -5" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M19 4.75L19.25 4.75L19.25 5L19 5.38L18.63 6.75L18.38 7.13L18.13 8.13L17.63 9.13L17.25 10.5L16.38 12.63L16.38 13.25L17 13.88L15.38 14L14.88 14.25L14.25 14.88L14 15.38L14 15.88L13.88 16L13.88 19.5L10.88 13.5L9.88 12.75L9.13 12.5L8.88 12.25L8.13 12L7.88 11.75L7.13 11.5L6.88 11.25L6.13 11L5.38 10.5L5.13 10.5L4.5 10.13L4.5 10L5.88 9.63L6.25 9.38L7.63 9L8.25 8.63L9.25 8.38L9.63 8.13L16.63 5.75L17.25 5.38L18.25 5.13Z",
      },
    ],
    ["path", { d: "M13.5 21l-.224 -.448l-3.276 -6.552l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-3.622 10.03", fill: "none" }],
    ["path", { d: "M22 22l-5 -5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M17 22l5 -5", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
