import { icon } from "../icon.js";

// Adapted from Tabler Icons "edit-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const EditOff = icon("EditOff", "edit-off", {
  nodes: [
    ["path", { d: "M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1" }],
    ["path", { d: "M10.507 10.498l-1.507 1.502v3h3l1.493 -1.498m2 -2.01l4.89 -4.907a2.1 2.1 0 0 0 -2.97 -2.97l-4.913 4.896" }, { r: "tilt", o: [10, 14] }],
    ["path", { d: "M16 5l3 3" }, { r: "tilt", o: [10, 14] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.88 8L6.63 8L9.13 10.5L8 11.75L8 15.25L8.13 15.5L8.75 16L12.25 16L13.5 14.88L16 17.38L16 18.13L15.88 18.5L15.5 18.88L15.13 19L5.88 19L5.5 18.88L5.13 18.5L5 18.13L5 8.88L5.13 8.5L5.5 8.13Z",
      },
    ],
    ["path", { d: "M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1", fill: "none" }],
    ["path", { d: "M10.507 10.498l-1.507 1.502v3h3l1.493 -1.498m2 -2.01l4.89 -4.907a2.1 2.1 0 0 0 -2.97 -2.97l-4.913 4.896", fill: "none" }, { r: "tilt", o: [10, 14] }],
    ["path", { d: "M16 5l3 3", fill: "none" }, { r: "tilt", o: [10, 14] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
