import { icon } from "../icon.js";

// Adapted from Tabler Icons "flag-minus" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FlagMinus = icon("FlagMinus", "flag-minus", {
  nodes: [
    ["path", { d: "M14.373 15.301a4.978 4.978 0 0 1 -2.373 -1.301a5 5 0 0 0 -7 0v-9a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9" }, { r: "swing", a: 4, o: [5, 9.5] }],
    ["path", { d: "M5 21v-7" }],
    ["path", { d: "M16 19h6" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.75 4.63L9.25 4.63L10 4.88L10.75 5.25L12.63 6.75L14.25 7.38L16.75 7.38L18 6.88L18 14.25L18.5 14.88L18.88 15L18.88 15.88L15.13 15.88L15.38 15.5L15.38 15L14.88 14.38L13.38 13.88L11.38 12.25L9.75 11.63L7.25 11.63L6 12.13L6 5.5L6.25 5.25Z",
      },
      { r: "swing", a: 4, o: [5, 9.5] },
    ],
    ["path", { d: "M14.373 15.301a4.978 4.978 0 0 1 -2.373 -1.301a5 5 0 0 0 -7 0v-9a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9", fill: "none" }, { r: "swing", a: 4, o: [5, 9.5] }],
    ["path", { d: "M5 21v-7", fill: "none" }],
    ["path", { d: "M16 19h6", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
