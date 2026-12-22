import { icon } from "../icon.js";

// Adapted from Tabler Icons "flag-search" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FlagSearch = icon("FlagSearch", "flag-search", {
  nodes: [
    ["path", { d: "M12 14a5 5 0 0 0 -7 0v-9a5 5 0 0 1 7 0a5 5 0 0 0 7 0v6" }, { r: "swing", a: 4, o: [5, 9.5] }],
    ["path", { d: "M5 21v-7" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", d: 0.1, o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8" }, { r: "tilt", d: 0.1, o: [18, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.75 4.63L9.25 4.63L10 4.88L10.75 5.25L12.63 6.75L14.25 7.38L16.75 7.38L18 6.88L18 11.25L18.63 11.88L14 11.88L12.88 12.25L12.25 12.88L11.38 12.25L9.75 11.63L7.25 11.63L6 12.13L6 5.5L6.25 5.25Z",
      },
      { r: "swing", a: 4, o: [5, 9.5] },
    ],
    ["path", { d: "M12 14a5 5 0 0 0 -7 0v-9a5 5 0 0 1 7 0a5 5 0 0 0 7 0v6", fill: "none" }, { r: "swing", a: 4, o: [5, 9.5] }],
    ["path", { d: "M5 21v-7", fill: "none" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", d: 0.1, o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8", fill: "none" }, { r: "tilt", d: 0.1, o: [18, 18] }],
  ],
});
