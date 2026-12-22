import { icon } from "../icon.js";

// Adapted from Tabler Icons "fence-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FenceOff = icon("FenceOff", "fence-off", {
  nodes: [
    ["path", { d: "M12 12h-8v4h12m4 0v-4h-4" }],
    ["path", { d: "M6 16v4h4v-4" }, { r: "grow", o: [8, 20] }],
    ["path", { d: "M10 12v-2m0 -4l-2 -2m-2 2v6" }, { r: "grow", d: 0.05, o: [8, 12] }],
    ["path", { d: "M14 16v4h4v-2" }, { r: "grow", d: 0.1, o: [16, 20] }],
    ["path", { d: "M18 12v-6l-2 -2l-2 2v4" }, { r: "grow", d: 0.15, o: [16, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 8.38L9 10.38L9 11L7 11Z" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M5 13L11.63 13L13.63 15L5 15Z" }],
    ["path", { d: "M7 17L9 17L9 19L7 19Z" }, { r: "grow", o: [8, 20] }],
    ["path", { d: "M15 17L15.63 17L17 18.38L17 19L15 19Z" }, { r: "grow", d: 0.1, o: [16, 20] }],
    ["path", { d: "M12 12h-8v4h12m4 0v-4h-4", fill: "none" }],
    ["path", { d: "M11.25 12L6 12" }, undefined, "cut"],
    ["path", { d: "M6 16L10 16" }, undefined, "cut"],
    ["path", { d: "M14 16L15.25 16" }, undefined, "cut"],
    ["path", { d: "M6 16v4h4v-4", fill: "none" }, { r: "grow", o: [8, 20] }],
    ["path", { d: "M10 12v-2m0 -4l-2 -2m-2 2v6", fill: "none" }, { r: "grow", d: 0.05, o: [8, 12] }],
    ["path", { d: "M10 12L10 10.75" }, { r: "grow", d: 0.05, o: [8, 12] }, "cut"],
    ["path", { d: "M14 16v4h4v-2", fill: "none" }, { r: "grow", d: 0.1, o: [16, 20] }],
    ["path", { d: "M18 19.25L18 18.75" }, { r: "grow", d: 0.1, o: [16, 20] }, "cut"],
    ["path", { d: "M18 12v-6l-2 -2l-2 2v4", fill: "none" }, { r: "grow", d: 0.15, o: [16, 12] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
