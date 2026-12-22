import { icon } from "../icon.js";

// Adapted from Tabler Icons "lock-bitcoin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LockBitcoin = icon("LockBitcoin", "lock-bitcoin", {
  nodes: [
    ["path", { d: "M17 21v-6m2 0v-1.5m0 9v-1.5m-2 -3h3m-1 0h.5a1.5 1.5 0 0 1 0 3h-3.5m3 -3h.5a1.5 1.5 0 0 0 0 -3h-3.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M13 21h-6a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h10" }],
    ["path", { d: "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.88 12L13 12L13 12.38L12.88 12.5L12.88 14.25L12.5 14L11.5 14L10.75 14.38L10.38 14.75L10 15.5L10 16.5L10.38 17.25L10.75 17.63L11.5 18L12.5 18L12.88 17.75L12.88 20L6.88 20L6.5 19.88L6.13 19.5L6 19.13L6 12.88L6.13 12.5L6.5 12.13Z",
      },
    ],
    ["path", { d: "M13 21h-6a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h10", fill: "none" }],
    ["path", { d: "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }, undefined, "cut"],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }, undefined, "line"],
    ["path", { d: "M17 21v -6", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 15v -1.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 22.5v -1.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M17 18h 3", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 18h 0.5 a 1.5 1.5 0 0 1 0 3 h -3.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 18h 0.5 a 1.5 1.5 0 0 0 0 -3 h -3.5", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
