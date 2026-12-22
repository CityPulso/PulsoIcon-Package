import { icon } from "../icon.js";

// Adapted from Tabler Icons "flag-share" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FlagShare = icon("FlagShare", "flag-share", {
  nodes: [
    ["path", { d: "M13.13 14.833a5.002 5.002 0 0 1 -1.13 -.833a5 5 0 0 0 -7 0v-9a5 5 0 0 1 7 0a5 5 0 0 0 7 0v8" }, { r: "swing", a: 4, o: [5, 9.5] }],
    ["path", { d: "M5 21v-7" }],
    ["path", { d: "M16 22l5 -5" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 2 }],
    ["path", { d: "M21 21.5v-4.5h-4.5" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.75 4.63L9.25 4.63L10 4.88L10.75 5.25L12.63 6.75L14.25 7.38L16.75 7.38L18 6.88L18 13.25L18.63 13.88L15 13.88L13.88 14.25L12.63 13.13L11.38 12.25L9.75 11.63L7.25 11.63L6 12.13L6 5.5L6.25 5.25Z",
      },
      { r: "swing", a: 4, o: [5, 9.5] },
    ],
    ["path", { d: "M13.13 14.833a5.002 5.002 0 0 1 -1.13 -.833a5 5 0 0 0 -7 0v-9a5 5 0 0 1 7 0a5 5 0 0 0 7 0v8", fill: "none" }, { r: "swing", a: 4, o: [5, 9.5] }],
    ["path", { d: "M5 21v-7", fill: "none" }],
    ["path", { d: "M16 22l5 -5", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 2 }],
    ["path", { d: "M21 21.5v-4.5h-4.5", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 2 }],
  ],
});
