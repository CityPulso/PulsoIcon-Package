import { icon } from "../icon.js";

// Adapted from Tabler Icons "tower-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TowerOff = icon("TowerOff", "tower-off", {
  nodes: [
    [
      "path",
      {
        d: "M10 6v-2a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2h3v-2a1 1 0 0 1 1 -1h1a1 1 0 0 1 1 1v4.394a2 2 0 0 1 -.336 1.11l-1.328 1.992a2 2 0 0 0 -.336 1.11v1.394m0 4v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-7.394a2 2 0 0 0 -.336 -1.11l-1.328 -1.992a2 2 0 0 1 -.336 -1.11v-4.394",
      },
      { r: "float", o: [12, 12] },
    ],
    ["path", { d: "M10 21v-5a2 2 0 1 1 4 0v5" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M5 6.38L11.63 13L11 13.13L10.13 13.63L9.63 14.13L9.13 15L9.13 15.38L9 15.5L9 20L7 20L7 11.88L6.63 11L6.25 10.63L6.13 10.25L5.13 8.88L5 8.5Z" },
      { r: "float", o: [12, 12] },
    ],
    ["path", { d: "M12 15L12.63 15.25L13 16L13 20L11 20L11 16L11.25 15.38Z" }, { r: "float", o: [12, 12] }],
    ["path", { d: "M15 16.38L17 18.38L17 20L15 20Z" }, { r: "float", o: [12, 12] }],
    [
      "path",
      {
        d: "M10 6v-2a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2h3v-2a1 1 0 0 1 1 -1h1a1 1 0 0 1 1 1v4.394a2 2 0 0 1 -.336 1.11l-1.328 1.992a2 2 0 0 0 -.336 1.11v1.394m0 4v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-7.394a2 2 0 0 0 -.336 -1.11l-1.328 -1.992a2 2 0 0 1 -.336 -1.11v-4.394",
        fill: "none",
      },
      { r: "float", o: [12, 12] },
    ],
    ["path", { d: "M18 18.75L18 19.5" }, { r: "float", o: [12, 12] }, "cut"],
    ["path", { d: "M10 21v-5a2 2 0 1 1 4 0v5" }, { r: "float", o: [12, 12] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
