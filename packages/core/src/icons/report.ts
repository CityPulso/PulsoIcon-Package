import { icon } from "../icon.js";

// Adapted from Tabler Icons "report" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Report = icon("Report", "report", {
  nodes: [
    ["path", { d: "M8 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h5.697" }],
    ["path", { d: "M18 14v4h4" }, { r: "spin", o: [18, 18] }],
    ["path", { d: "M18 11v-4a2 2 0 0 0 -2 -2h-2" }],
    ["path", { d: "M8 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2" }],
    ["path", { d: "M14 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" }],
    ["path", { d: "M8 11h4" }, { r: "growX", o: [8, 11] }],
    ["path", { d: "M8 15h3" }, { r: "growX", d: 0.15, o: [8, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.88 4L12.13 4L12.5 4.13L12.88 4.5L13 4.88L12.88 5.5L12.5 5.88L12.13 6L9.88 6L9.5 5.88L9.13 5.5L9 4.88L9.13 4.5L9.5 4.13Z" }],
    [
      "path",
      {
        d: "M16.88 15.25L17 15.25L17 18.25L17.5 18.88L17.75 19L20.75 19L20.13 20.13L19.13 20.75L18.13 20.88L18 21L17.88 20.88L16.88 20.75L15.88 20.13L15.25 19.13L15.13 18.13L15 18L15.13 17.88L15.25 16.88L15.88 15.88Z",
      },
    ],
    ["path", { d: "M19 15.25L20.13 15.88L20.75 17L19 17Z" }, { r: "spin", o: [18, 18] }],
    ["path", { d: "M8 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h5.697", fill: "none" }],
    ["path", { d: "M18 14v4h4" }, { r: "spin", o: [18, 18] }, "line"],
    ["path", { d: "M18 11v-4a2 2 0 0 0 -2 -2h-2", fill: "none" }],
    ["path", { d: "M8 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2", fill: "none" }],
    ["path", { d: "M14 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0", fill: "none" }],
    ["path", { d: "M8 11h4", fill: "none" }, { r: "growX", o: [8, 11] }],
    ["path", { d: "M8 15h3", fill: "none" }, { r: "growX", d: 0.15, o: [8, 15] }],
  ],
});
