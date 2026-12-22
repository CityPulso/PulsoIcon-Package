import { icon } from "../icon.js";

// Adapted from Tabler Icons "location-check" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LocationCheck = icon("LocationCheck", "location-check", {
  nodes: [
    ["path", { d: "M11.512 17.023l-1.512 -3.023l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-4.45 12.324" }],
    ["path", { d: "M15 19l2 2l4 -4" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M19 4.75L19.25 4.75L19.25 5L18.63 6.38L18.38 7.38L18.13 7.75L17.75 9.13L17.5 9.5L17 11.25L16.75 11.63L16 13.88L14 13.88L13.88 14L13.38 14L12.88 14.25L12.25 14.88L12 15.38L12 15.75L11.63 14.88L11.38 14.63L11.13 13.88L10.5 13.13L4.5 10.13L4.5 10L5.88 9.63L6.25 9.38L7.63 9L8.25 8.63L9.25 8.38L9.63 8.13L16.63 5.75L17.25 5.38L18.25 5.13Z",
      },
    ],
    ["path", { d: "M11.512 17.023l-1.512 -3.023l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-4.45 12.324", fill: "none" }],
    ["path", { d: "M15 19l2 2l4 -4", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
