import { icon } from "../icon.js";

// Adapted from Tabler Icons "receipt-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ReceiptOff = icon("ReceiptOff", "receipt-off", {
  nodes: [
    ["path", { d: "M5 21v-16m2 -2h10a2 2 0 0 1 2 2v10m0 4.01v1.99l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2" }, { r: "sway", a: 2, o: [12, 12] }],
    ["path", { d: "M11 7l4 0" }, { r: "growX", d: 0.1, o: [11, 7] }],
    ["path", { d: "M9 11l2 0" }, { r: "growX", d: 0.2, o: [9, 11] }],
    ["path", { d: "M13 15l2 0" }, { r: "growX", d: 0.3, o: [13, 15] }],
    ["path", { d: "M15 11l0 .01" }, { r: "pop", d: 0.35, o: [15, 11] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6 7.38L8.63 10L8 10.75L8.13 11.5L8.75 12L10.63 12L12.63 14L12 14.75L12.13 15.5L12.75 16L14.63 16L17.13 18.5L16.25 18L15.75 18L14 19.63L12.5 18.13L11.75 18L10 19.63L8.5 18.13L7.75 18L6 19.13Z",
      },
      { r: "sway", a: 2, o: [12, 12] },
    ],
    ["path", { d: "M5 21v-16m2 -2h10a2 2 0 0 1 2 2v10m0 4.01v1.99l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2", fill: "none" }, { r: "sway", a: 2, o: [12, 12] }],
    ["path", { d: "M11 7l4 0", fill: "none" }, { r: "growX", d: 0.1, o: [11, 7] }],
    ["path", { d: "M9 11l2 0", fill: "none" }, { r: "growX", d: 0.2, o: [9, 11] }],
    ["path", { d: "M9 11L10.25 11" }, { r: "growX", d: 0.2, o: [9, 11] }, "cut"],
    ["path", { d: "M13 15l2 0", fill: "none" }, { r: "growX", d: 0.3, o: [13, 15] }],
    ["path", { d: "M13 15L14.25 15" }, { r: "growX", d: 0.3, o: [13, 15] }, "cut"],
    ["path", { d: "M15 11l0 .01", fill: "none" }, { r: "pop", d: 0.35, o: [15, 11] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
