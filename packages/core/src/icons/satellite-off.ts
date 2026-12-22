import { icon } from "../icon.js";

// Adapted from Tabler Icons "satellite-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SatelliteOff = icon("SatelliteOff", "satellite-off", {
  nodes: [
    ["path", { d: "M7.707 3.707l5.586 5.586m-1.293 2.707l-1.293 1.293a1 1 0 0 1 -1.414 0l-5.586 -5.586a1 1 0 0 1 0 -1.414l1.293 -1.293" }, { r: "turn", a: 15, o: [11, 11] }],
    ["path", { d: "M6 10l-3 3l3 3l3 -3" }, { r: "turn", a: 15, o: [11, 11] }],
    ["path", { d: "M10 6l3 -3l3 3l-3 3" }, { r: "turn", a: 15, o: [11, 11] }],
    ["path", { d: "M12 12l1.5 1.5" }, { r: "turn", a: 15, o: [11, 11] }],
    ["path", { d: "M14.5 17c.69 0 1.316 -.28 1.769 -.733" }, { r: "pop", d: 0.1, o: [15, 16] }],
    ["path", { d: "M15 21c1.654 0 3.151 -.67 4.237 -1.752m1.507 -2.507a6 6 0 0 0 .256 -1.741" }, { r: "pop", d: 0.25, o: [18, 18] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13 4.38L14.63 6L13 7.63L11.38 6Z" }, { r: "turn", a: 15, o: [11, 11] }],
    ["path", { d: "M5 6.38L10.63 12L10.13 12.5L9.88 12.5L4.5 7.13L4.5 6.88Z" }, { r: "turn", a: 15, o: [11, 11] }],
    ["path", { d: "M6 11.38L7.63 13L6 14.63L4.38 13Z" }, { r: "turn", a: 15, o: [11, 11] }],
    [
      "path",
      { d: "M7.707 3.707l5.586 5.586m-1.293 2.707l-1.293 1.293a1 1 0 0 1 -1.414 0l-5.586 -5.586a1 1 0 0 1 0 -1.414l1.293 -1.293", fill: "none" },
      { r: "turn", a: 15, o: [11, 11] },
    ],
    ["path", { d: "M8.77 12.77L6.15 10.15" }, { r: "turn", a: 15, o: [11, 11] }, "cut"],
    ["path", { d: "M6 10l-3 3l3 3l3 -3", fill: "none" }, { r: "turn", a: 15, o: [11, 11] }],
    ["path", { d: "M10 6l3 -3l3 3l-3 3", fill: "none" }, { r: "turn", a: 15, o: [11, 11] }],
    ["path", { d: "M12 12l1.5 1.5", fill: "none" }, { r: "turn", a: 15, o: [11, 11] }],
    ["path", { d: "M14.5 17c.69 0 1.316 -.28 1.769 -.733", fill: "none" }, { r: "pop", d: 0.1, o: [15, 16] }],
    ["path", { d: "M15 21c1.654 0 3.151 -.67 4.237 -1.752m1.507 -2.507a6 6 0 0 0 .256 -1.741", fill: "none" }, { r: "pop", d: 0.25, o: [18, 18] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
