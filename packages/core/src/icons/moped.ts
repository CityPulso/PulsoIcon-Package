import { icon } from "../icon.js";

// Adapted from Tabler Icons "moped" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Moped = icon("Moped", "moped", {
  nodes: [
    ["path", { d: "M16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [18, 17] }],
    ["path", { d: "M5 16v1a2 2 0 0 0 4 0v-5h-3a3 3 0 0 0 -3 3v1h10a6 6 0 0 1 5 -4v-5a2 2 0 0 0 -2 -2h-1" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M6 9l3 0" }, { r: "slide", x: 1, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.63 13L8 13L8 15L4 15L4 14.63L4.5 13.63Z" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M18 16L18.63 16.25L19 17L18.75 17.63L18 18L17.38 17.75L17 17L17.25 16.38Z" }, { r: "spin", o: [18, 17] }],
    ["path", { d: "M6 17L8 17L7.75 17.63L7 18L6.38 17.75Z" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [18, 17] }],
    ["path", { d: "M5 16v1a2 2 0 0 0 4 0v-5h-3a3 3 0 0 0 -3 3v1h10a6 6 0 0 1 5 -4v-5a2 2 0 0 0 -2 -2h-1", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M5 16L8.75 16" }, { r: "slide", x: 1, a: 1 }, "cut"],
    ["path", { d: "M6 9l3 0", fill: "none" }, { r: "slide", x: 1, a: 1 }],
  ],
});
