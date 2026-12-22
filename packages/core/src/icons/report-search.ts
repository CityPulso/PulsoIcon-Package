import { icon } from "../icon.js";

// Adapted from Tabler Icons "report-search" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ReportSearch = icon("ReportSearch", "report-search", {
  nodes: [
    ["path", { d: "M8 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h5.697" }],
    ["path", { d: "M18 12v-5a2 2 0 0 0 -2 -2h-2" }],
    ["path", { d: "M8 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2" }],
    ["path", { d: "M8 11h4" }],
    ["path", { d: "M8 15h3" }],
    ["path", { d: "M14 17.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0" }, { r: "tilt", o: [16.5, 17.5] }],
    ["path", { d: "M18.5 19.5l2.5 2.5" }, { r: "tilt", o: [16.5, 17.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.88 4L12.13 4L12.5 4.13L12.88 4.5L13 4.88L12.88 5.5L12.5 5.88L12.13 6L9.88 6L9.5 5.88L9.13 5.5L9 4.88L9.13 4.5L9.5 4.13Z" }],
    ["path", { d: "M16.5 16L17.5 16.38L18 17.5L17.63 18.5L16.5 19L15.5 18.63L15 17.5L15.38 16.5Z" }, { r: "tilt", o: [16.5, 17.5] }],
    ["path", { d: "M8 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h5.697", fill: "none" }],
    ["path", { d: "M18 12v-5a2 2 0 0 0 -2 -2h-2", fill: "none" }],
    ["path", { d: "M8 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2", fill: "none" }],
    ["path", { d: "M8 11h4", fill: "none" }],
    ["path", { d: "M8 15h3", fill: "none" }],
    ["path", { d: "M14 17.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0", fill: "none" }, { r: "tilt", o: [16.5, 17.5] }],
    ["path", { d: "M18.5 19.5l2.5 2.5", fill: "none" }, { r: "tilt", o: [16.5, 17.5] }],
  ],
});
