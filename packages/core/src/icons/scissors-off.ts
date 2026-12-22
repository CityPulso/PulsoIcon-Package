import { icon } from "../icon.js";

// Adapted from Tabler Icons "scissors-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ScissorsOff = icon("ScissorsOff", "scissors-off", {
  nodes: [
    ["path", { d: "M4.432 4.442a3 3 0 1 0 4.114 4.146" }, { r: "turn", a: -10, o: [10, 12] }],
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "turn", a: 10, o: [10, 12] }],
    ["path", { d: "M8.6 15.4l3.4 -3.4m2 -2l5 -5" }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.38 5.88L7.13 8.63L6.25 9L6.13 8.88L5.38 8.88L4.75 8.5L4.13 7.63L4.13 6.5Z" }, { r: "turn", a: -10, o: [10, 12] }],
    ["path", { d: "M6 15L7.13 15.38L7.63 15.88L8 17L7.63 18.13L7.13 18.63L6 19L4.88 18.63L4.38 18.13L4 17L4.38 15.88L4.88 15.38Z" }, { r: "turn", a: 10, o: [10, 12] }],
    ["path", { d: "M4.432 4.442a3 3 0 1 0 4.114 4.146", fill: "none" }, { r: "turn", a: -10, o: [10, 12] }],
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "turn", a: 10, o: [10, 12] }],
    ["path", { d: "M8.6 15.4l3.4 -3.4m2 -2l5 -5", fill: "none" }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
