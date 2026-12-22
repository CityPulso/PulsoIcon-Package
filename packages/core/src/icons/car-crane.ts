import { icon } from "../icon.js";

// Adapted from Tabler Icons "car-crane" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CarCrane = icon("CarCrane", "car-crane", {
  nodes: [
    ["path", { d: "M3 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [5, 17] }],
    ["path", { d: "M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [17, 17] }],
    ["path", { d: "M7 18h8m4 0h2v-6a5 5 0 0 0 -5 -5h-1l1.5 5h4.5" }],
    ["path", { d: "M12 18v-11h3" }],
    ["path", { d: "M3 17v-5h9" }],
    ["path", { d: "M4 12v-6l18 -3v2" }, { r: "turn", a: -8, o: [4, 12] }],
    ["path", { d: "M8 12v-4l-4 -2" }, { r: "turn", a: -8, o: [4, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 7.63L7 8.63L7 11L5 11Z" }, { r: "turn", a: -8, o: [4, 12] }],
    [
      "path",
      {
        d: "M13 8L14.25 8L14.88 10L14.88 10.38L15.38 11.63L15.38 12L16 12.88L16.25 13L20 13L20 17L19.88 16L19.38 15.13L18.5 14.38L17.5 14L16.5 14L15.5 14.38L14.38 15.5L14.13 16L14 17L13 17Z",
      },
    ],
    ["path", { d: "M16.38 8L16.5 8.13L17.38 8.25L18.63 9L19.38 9.88L19.88 11L17.25 11Z" }],
    ["path", { d: "M4 13L11 13L11 17L8 17L7.88 16L7.38 15.13L6.88 14.63L6 14.13L5.63 14.13L5.5 14L4 14.13Z" }],
    ["path", { d: "M3 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [5, 17] }],
    ["path", { d: "M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [17, 17] }],
    ["path", { d: "M7 18h8m4 0h2v-6a5 5 0 0 0 -5 -5h-1l1.5 5h4.5", fill: "none" }],
    ["path", { d: "M15.14 7.48L16.5 12L20.5 12" }, undefined, "cut"],
    ["path", { d: "M12 18v-11h3", fill: "none" }],
    ["path", { d: "M12 17.5L12 12" }, undefined, "cut"],
    ["path", { d: "M3 17v-5h9", fill: "none" }],
    ["path", { d: "M4 12L8 12" }, undefined, "cut"],
    ["path", { d: "M4 12v-6l18 -3v2", fill: "none" }, { r: "turn", a: -8, o: [4, 12] }],
    ["path", { d: "M8 12v-4l-4 -2", fill: "none" }, { r: "turn", a: -8, o: [4, 12] }],
    ["path", { d: "M6.22 7.11L5.11 6.56" }, { r: "turn", a: -8, o: [4, 12] }, "cut"],
  ],
});
