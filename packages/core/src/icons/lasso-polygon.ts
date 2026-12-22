import { icon } from "../icon.js";

// Adapted from Tabler Icons "lasso-polygon" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LassoPolygon = icon("LassoPolygon", "lasso-polygon", {
  nodes: [
    ["path", { d: "M4.028 13.252l-1.028 -3.252l2 -7l7 5l8 -3l1 9l-9 3l-5.144 -1.255" }, { r: "draw" }],
    ["path", { d: "M3 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "swing", d: 0.2, a: 12, o: [5, 15] }],
    ["path", { d: "M5 17c0 1.42 .316 2.805 1 4" }, { r: "swing", d: 0.2, a: 12, o: [5, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.63 4.63L9.63 7.63L10 7.75L10.88 8.5L11.75 9L12.75 8.88L13.75 8.38L16.13 7.63L16.75 7.25L17.75 7L19.13 6.38L19.88 13.25L12.25 15.88L11.5 15.88L10.5 15.5L10 15.5L9.88 15.38L8 15L7.88 14L7.38 13.13L6.88 12.63L6 12.13L4.75 12L4.5 11.5L4.38 10.75L4.13 10.38L4.13 9.63L4.5 8.75L4.63 7.88L4.88 7.38L4.88 7Z",
      },
      { r: "draw" },
    ],
    ["path", { d: "M4.028 13.252l-1.028 -3.252l2 -7l7 5l8 -3l1 9l-9 3l-5.144 -1.255", fill: "none" }, { r: "draw" }],
    ["path", { d: "M3 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "swing", d: 0.2, a: 12, o: [5, 15] }],
    ["path", { d: "M5 17c0 1.42 .316 2.805 1 4", fill: "none" }, { r: "swing", d: 0.2, a: 12, o: [5, 15] }],
  ],
});
