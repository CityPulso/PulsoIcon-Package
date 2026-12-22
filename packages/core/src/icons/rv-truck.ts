import { icon } from "../icon.js";

// Adapted from Tabler Icons "rv-truck" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const RvTruck = icon("RvTruck", "rv-truck", {
  nodes: [
    ["path", { d: "M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [7, 17] }],
    ["path", { d: "M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [17, 17] }],
    ["path", { d: "M9 17h6" }],
    [
      "path",
      { d: "M19 17h1a1 1 0 0 0 1 -1v-4.528a2 2 0 0 0 -.211 -.894l-.96 -1.92a3 3 0 0 0 -2.683 -1.658h-11.146a3 3 0 0 0 -3 3v6a1 1 0 0 0 1 1h1" },
      { r: "bounce", y: -1, a: 0.6 },
    ],
    ["path", { d: "M3 12h18" }, { r: "bounce", y: -1, a: 0.6 }],
    ["path", { d: "M15 12v-5" }, { r: "bounce", y: -1, a: 0.6 }],
    ["path", { d: "M6 5.5a1.5 1.5 0 0 1 1.5 -1.5h7a1.5 1.5 0 0 1 1.5 1.5a1.5 1.5 0 0 1 -1.5 1.5h-7a1.5 1.5 0 0 1 -1.5 -1.5" }, { r: "bounce", y: -1, a: 0.6 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7.38 5L14.63 5L15 5.38L15 5.63L14.63 6L7.38 6L7 5.63L7 5.38Z" }, { r: "bounce", y: -1, a: 0.6 }],
    ["path", { d: "M5.63 8L14 8L14 11L4 11L4 9.63L4.25 9.25L4.25 9L4.63 8.5Z" }, { r: "bounce", y: -1, a: 0.6 }],
    ["path", { d: "M16 8L17.38 8L17.5 8.13L17.88 8.13L18.63 8.63L19.88 11L16 11Z" }, { r: "bounce", y: -1, a: 0.6 }],
    [
      "path",
      {
        d: "M4 13L20 13L20 16L19.75 15.88L19.38 15.13L18.88 14.63L18 14.13L17.63 14.13L17.5 14L16.5 14L15.5 14.38L14.63 15.13L14.13 16L9.88 16L9.38 15.13L8.5 14.38L7.5 14L6.5 14L6.38 14.13L6 14.13L5.13 14.63L4.63 15.13L4.25 15.88L4 16Z",
      },
      { r: "bounce", y: -1, a: 0.6 },
    ],
    ["path", { d: "M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [7, 17] }],
    ["path", { d: "M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [17, 17] }],
    ["path", { d: "M9 17h6", fill: "none" }],
    [
      "path",
      { d: "M19 17h1a1 1 0 0 0 1 -1v-4.528a2 2 0 0 0 -.211 -.894l-.96 -1.92a3 3 0 0 0 -2.683 -1.658h-11.146a3 3 0 0 0 -3 3v6a1 1 0 0 0 1 1h1", fill: "none" },
      { r: "bounce", y: -1, a: 0.6 },
    ],
    ["path", { d: "M16.16 7L6.25 7" }, { r: "bounce", y: -1, a: 0.6 }, "cut"],
    ["path", { d: "M3 12h18" }, { r: "bounce", y: -1, a: 0.6 }, "cut"],
    ["path", { d: "M15 12v-5" }, { r: "bounce", y: -1, a: 0.6 }, "cut"],
    ["path", { d: "M6 5.5a1.5 1.5 0 0 1 1.5 -1.5h7a1.5 1.5 0 0 1 1.5 1.5a1.5 1.5 0 0 1 -1.5 1.5h-7a1.5 1.5 0 0 1 -1.5 -1.5", fill: "none" }, { r: "bounce", y: -1, a: 0.6 }],
    ["path", { d: "M15.65 6.45L15.07 6.89L14.5 7L7.5 7L6.93 6.89L6.35 6.45" }, { r: "bounce", y: -1, a: 0.6 }, "cut"],
  ],
});
