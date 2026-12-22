import { icon } from "../icon.js";

// Adapted from Tabler Icons "building-carousel" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BuildingCarousel = icon("BuildingCarousel", "building-carousel", {
  nodes: [
    ["path", { d: "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M3 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M10 4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M17 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M3 16a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M17 16a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M8 22l4 -10l4 10" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 7L12.13 7.13L13.88 7.38L14.88 8.13L15.25 8.25L15.75 8.75L15.88 9.13L16.63 10.13L16.75 11.25L17 12L16.88 12.13L16.63 13.88L15.88 14.88L15.75 15.25L15.25 15.75L14.75 16L13.5 13.13L13.38 12.5L12.88 11.5L12.25 11L11.75 11L11.13 11.5L9.25 16L8.75 15.75L8.25 15.25L8.13 14.88L7.38 13.88L7.25 12.75L7 12L7.13 11.88L7.38 10.13L8.13 9.13L8.25 8.75L8.75 8.25L9.13 8.13L10.13 7.38L11.25 7.25Z",
      },
      { r: "spin", o: [12, 12] },
    ],
    ["path", { d: "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M7.24 15.46L7.5 15.85" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M16.5 15.85L16.76 15.46" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M16.76 8.54L16.5 8.15" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M13.38 6.27L12.92 6.18" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M11.08 6.18L10.62 6.27" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M7.5 8.15L7.24 8.54" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M3 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M10 4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M17 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M3 16a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M17 16a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M8 22l4 -10l4 10", fill: "none" }],
    ["path", { d: "M11.36 13.59L12 12L12.64 13.59" }, undefined, "cut"],
  ],
});
