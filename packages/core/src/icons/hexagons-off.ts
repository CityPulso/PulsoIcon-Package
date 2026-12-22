import { icon } from "../icon.js";

// Adapted from Tabler Icons "hexagons-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HexagonsOff = icon("HexagonsOff", "hexagons-off", {
  nodes: [
    ["path", { d: "M4 18v-5l4 -2l4 2v5l-4 2l-4 -2" }, { r: "pop", o: [8, 15] }],
    ["path", { d: "M8 11v-3m1.332 -2.666l2.668 -1.334l4 2v5" }, { r: "pop", d: 0.08, o: [12, 8] }],
    ["path", { d: "M12 13l.661 -.331" }],
    ["path", { d: "M15.345 11.328l.655 -.328l4 2v3m-1.334 2.667l-2.666 1.333l-4 -2" }, { r: "pop", d: 0.16, o: [16, 15] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8 12.13L11 13.63L11 17.38L8 18.88L5 17.38L5 13.63Z" }, { r: "pop", o: [8, 15] }],
    ["path", { d: "M13 14.38L17 18.38L16.88 18.5L16.63 18.5L16 18.88L13 17.38Z" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M4 18v-5l4 -2l4 2v5l-4 2l-4 -2", fill: "none" }, { r: "pop", o: [8, 15] }],
    ["path", { d: "M8.44 11.22L12 13L12 17.5" }, { r: "pop", o: [8, 15] }, "cut"],
    ["path", { d: "M8 11v-3m1.332 -2.666l2.668 -1.334l4 2v5", fill: "none" }, { r: "pop", d: 0.08, o: [12, 8] }],
    ["path", { d: "M12 13l.661 -.331" }, undefined, "line"],
    ["path", { d: "M15.345 11.328l.655 -.328l4 2v3m-1.334 2.667l-2.666 1.333l-4 -2", fill: "none" }, { r: "pop", d: 0.16, o: [16, 15] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
