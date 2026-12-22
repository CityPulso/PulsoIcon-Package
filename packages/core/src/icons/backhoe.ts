import { icon } from "../icon.js";

// Adapted from Tabler Icons "backhoe" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Backhoe = icon("Backhoe", "backhoe", {
  nodes: [
    ["path", { d: "M2 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [4, 17] }],
    ["path", { d: "M11 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [13, 17] }],
    ["path", { d: "M13 19l-9 0" }],
    ["path", { d: "M4 15l9 0" }],
    ["path", { d: "M8 12v-5h2a3 3 0 0 1 3 3v5" }],
    ["path", { d: "M5 15v-2a1 1 0 0 1 1 -1h7" }],
    ["path", { d: "M21.12 9.88l-3.12 -4.88l-5 5" }, { r: "turn", a: -15, o: [13, 10] }],
    ["path", { d: "M21.12 9.88a3 3 0 0 1 -2.12 5.12a3 3 0 0 1 -2.12 -.88l4.24 -4.24" }, { r: "turn", a: -15, o: [13, 10] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 8L10.38 8L11.38 8.5L12 9.63L12 11L9 11Z" }],
    ["path", { d: "M20.88 11.5L21 11.63L21 12.13L20.63 13.13L20.13 13.63L19.63 13.88L19.13 13.88L19 14L18.5 13.88Z" }, { r: "turn", a: -15, o: [13, 10] }],
    ["path", { d: "M6 13L12 13L12 14L6 14Z" }],
    ["path", { d: "M4 16L4.63 16.25L5 17L4.75 17.63L4 18L3.38 17.75L3 17L3.25 16.38Z" }, { r: "spin", o: [4, 17] }],
    ["path", { d: "M6.88 16L10.13 16L10.13 16.38L10 16.5L10.13 18L6.88 18L6.88 17.63L7 17.5Z" }],
    ["path", { d: "M13 16L13.63 16.25L14 17L13.75 17.63L13 18L12.38 17.75L12 17L12.25 16.38Z" }, { r: "spin", o: [13, 17] }],
    ["path", { d: "M2 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [4, 17] }],
    ["path", { d: "M5.25 18.52L5.41 18.41L5.85 17.77L6 17L5.85 16.23L5.74 16.07L5.41 15.59L4.77 15.15" }, { r: "spin", o: [4, 17] }, "cut"],
    ["path", { d: "M11 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [13, 17] }],
    ["path", { d: "M11 17L11.15 17.77L11.59 18.41L11.75 18.52" }, { r: "spin", o: [13, 17] }, "cut"],
    ["path", { d: "M12.81 15.04L12.23 15.15L11.59 15.59L11.15 16.23L11 17" }, { r: "spin", o: [13, 17] }, "cut"],
    ["path", { d: "M13 19l-9 0", fill: "none" }],
    ["path", { d: "M4 15l9 0", fill: "none" }],
    ["path", { d: "M5 15L12.75 15" }, undefined, "cut"],
    ["path", { d: "M8 12v-5h2a3 3 0 0 1 3 3v5", fill: "none" }],
    ["path", { d: "M5 15v-2a1 1 0 0 1 1 -1h7", fill: "none" }],
    ["path", { d: "M8 12L12.5 12" }, undefined, "cut"],
    ["path", { d: "M21.12 9.88l-3.12 -4.88l-5 5", fill: "none" }, { r: "turn", a: -15, o: [13, 10] }],
    ["path", { d: "M21.12 9.88a3 3 0 0 1 -2.12 5.12a3 3 0 0 1 -2.12 -.88l4.24 -4.24", fill: "none" }, { r: "turn", a: -15, o: [13, 10] }],
  ],
});
