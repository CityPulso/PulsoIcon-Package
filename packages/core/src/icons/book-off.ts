import { icon } from "../icon.js";

// Adapted from Tabler Icons "book-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BookOff = icon("BookOff", "book-off", {
  nodes: [
    ["path", { d: "M3 19a9 9 0 0 1 9 0a9 9 0 0 1 5.899 -1.096" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M3 6a9 9 0 0 1 2.114 -.884m3.8 -.21c1.07 .17 2.116 .534 3.086 1.094a9 9 0 0 1 9 0" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M3 6v13" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M12 6v2m0 4v7" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M21 6v11" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.88 6.25L11 12.38L11 17.38L9.88 17L8.13 16.88L8 16.75L5.88 16.88L4 17.38L4 6.63Z" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M3 19a9 9 0 0 1 9 0a9 9 0 0 1 5.899 -1.096", fill: "none" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M3 6a9 9 0 0 1 2.114 -.884m3.8 -.21c1.07 .17 2.116 .534 3.086 1.094a9 9 0 0 1 9 0", fill: "none" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M3 6v13", fill: "none" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M12 6v2m0 4v7", fill: "none" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M12 12.75L12 13.75" }, { r: "float", o: [12, 12] }, "cut"],
    ["path", { d: "M21 6v11", fill: "none" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
