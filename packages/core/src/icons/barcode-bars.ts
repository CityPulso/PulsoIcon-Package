import { icon } from "../icon.js";

// Adapted from Tabler Icons "barcode-bars" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BarcodeBars = icon("BarcodeBars", "barcode-bars", {
  nodes: [
    ["path", { d: "M3 5v14" }, { r: "grow", o: [3, 12] }],
    ["path", { d: "M6 5v14" }, { r: "grow", d: 0.05, o: [6, 12] }],
    ["path", { d: "M10 5h-1v14h1v-14" }, { r: "grow", d: 0.1, o: [9.5, 12] }],
    ["path", { d: "M13 5v14" }, { r: "grow", d: 0.15, o: [13, 12] }],
    ["path", { d: "M17 5h-1v14h1v-14" }, { r: "grow", d: 0.2, o: [16.5, 12] }],
    ["path", { d: "M20 5v14" }, { r: "grow", d: 0.25, o: [20, 12] }],
  ],
});
