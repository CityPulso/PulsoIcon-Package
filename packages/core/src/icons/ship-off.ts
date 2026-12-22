import { icon } from "../icon.js";

// Adapted from Tabler Icons "ship-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ShipOff = icon("ShipOff", "ship-off", {
  nodes: [
    [
      "path",
      {
        d: "M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1",
      },
      { r: "slide", d: 0, x: 1, y: 0, a: 1 },
    ],
    ["path", { d: "M4 18l-1 -5h10m4 0h4l-1.334 2.668" }, { r: "sway", d: 0.05, a: 4, o: [12, 18] }],
    ["path", { d: "M5 13v-6h2m4 0h2l4 6" }, { r: "sway", d: 0.05, a: 4, o: [12, 18] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 8L6.63 8L10.63 12L6 12Z" }, { r: "draw", d: 0.15 }],
    [
      "path",
      {
        d: "M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1",
        fill: "none",
      },
      { r: "slide", d: 0, x: 1, y: 0, a: 1 },
    ],
    ["path", { d: "M4 18l-1 -5h10m4 0h4l-1.334 2.668", fill: "none" }, { r: "sway", d: 0.05, a: 4, o: [12, 18] }],
    ["path", { d: "M5 13v-6h2m4 0h2l4 6", fill: "none" }, { r: "sway", d: 0.05, a: 4, o: [12, 18] }],
    ["path", { d: "M5.75 7L6.25 7" }, { r: "sway", d: 0.05, a: 4, o: [12, 18] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
