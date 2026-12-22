import { icon } from "../icon.js";

// Adapted from Tabler Icons "chart-bar-popular" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ChartBarPopular = icon("ChartBarPopular", "chart-bar-popular", {
  nodes: [
    ["path", { d: "M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" }, { r: "grow", o: [6, 20] }],
    ["path", { d: "M9 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10" }, { r: "grow", d: 0.1, o: [12, 20] }],
    ["path", { d: "M15 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14" }, { r: "grow", d: 0.2, o: [18, 20] }],
    ["path", { d: "M4 20h14" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M16 5L20 5L20 19L16 19Z" }, { r: "grow", d: 0.2, o: [18, 20] }],
    ["path", { d: "M10 9L14 9L14 19L10 19Z" }, { r: "grow", d: 0.1, o: [12, 20] }],
    ["path", { d: "M4 13L8 13L8 19L4 19Z" }, { r: "grow", o: [6, 20] }],
    ["path", { d: "M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6", fill: "none" }, { r: "grow", o: [6, 20] }],
    ["path", { d: "M8.71 12.29L8.92 12.62L9 13L9 19L8.92 19.38" }, { r: "grow", o: [6, 20] }, "cut"],
    ["path", { d: "M9 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10", fill: "none" }, { r: "grow", d: 0.1, o: [12, 20] }],
    ["path", { d: "M14.71 8.29L14.92 8.62L15 9L15 19L14.92 19.38" }, { r: "grow", d: 0.1, o: [12, 20] }, "cut"],
    ["path", { d: "M9.08 19.38L9 19L9 12" }, { r: "grow", d: 0.1, o: [12, 20] }, "cut"],
    ["path", { d: "M15 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14", fill: "none" }, { r: "grow", d: 0.2, o: [18, 20] }],
    ["path", { d: "M15.08 19.38L15 19L15 8" }, { r: "grow", d: 0.2, o: [18, 20] }, "cut"],
    ["path", { d: "M4 20h14", fill: "none" }],
  ],
});
