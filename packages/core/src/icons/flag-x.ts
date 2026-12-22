import { icon } from "../icon.js";

// Adapted from Tabler Icons "flag-x" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FlagX = icon("FlagX", "flag-x", {
  nodes: [
    ["path", { d: "M13.533 15.028a4.988 4.988 0 0 1 -1.533 -1.028a5 5 0 0 0 -7 0v-9a5 5 0 0 1 7 0a5 5 0 0 0 7 0v8.5" }, { r: "swing", a: 4, o: [5, 9.5] }],
    ["path", { d: "M5 21v-7" }],
    ["path", { d: "M22 22l-5 -5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M17 22l5 -5" }, { r: "draw", d: 0.25 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.75 4.63L9.25 4.63L10 4.88L10.75 5.25L12.63 6.75L14.25 7.38L16.75 7.38L18 6.88L18 13.75L18.13 13.88L16 13.88L15.88 14L15.38 14L14.38 14.63L13.88 14L13.25 13.75L11.38 12.25L9.75 11.63L7.25 11.63L6 12.13L6 5.5L6.25 5.25Z",
      },
      { r: "swing", a: 4, o: [5, 9.5] },
    ],
    ["path", { d: "M13.533 15.028a4.988 4.988 0 0 1 -1.533 -1.028a5 5 0 0 0 -7 0v-9a5 5 0 0 1 7 0a5 5 0 0 0 7 0v8.5", fill: "none" }, { r: "swing", a: 4, o: [5, 9.5] }],
    ["path", { d: "M5 21v-7", fill: "none" }],
    ["path", { d: "M22 22l-5 -5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M17 22l5 -5", fill: "none" }, { r: "draw", d: 0.25 }],
  ],
});
