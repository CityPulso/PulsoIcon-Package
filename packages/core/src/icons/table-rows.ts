import { icon } from "../icon.js";

// Adapted from Iconoir "table-rows" (MIT, Copyright (c) 2021 Luca Burgio).
export const TableRows = icon("TableRows", "table-rows", {
  nodes: [
    [
      "path",
      {
        d: "M3 12H7.5H12H16.5H21M3 12V16.5M3 12V7.5M21 12V16.5M21 12V7.5M3 16.5V20.4C3 20.7314 3.26863 21 3.6 21H7.5H12H16.5H20.4C20.7314 21 21 20.7314 21 20.4V16.5M3 16.5H7.5H12H16.5H21M21 7.5V3.6C21 3.26863 20.7314 3 20.4 3H16.5H12H7.5H3.6C3.26863 3 3 3.26863 3 3.6V7.5M21 7.5H16.5H12H7.5H3",
      },
      { r: "press", a: 0.08, o: [12, 12] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 4L20 4L20 6.5L4 6.5Z" }, { r: "press", a: 0.08, o: [12, 12] }],
    ["path", { d: "M4 8.5L20 8.5L20 11L4 11Z" }, { r: "press", a: 0.08, o: [12, 12] }],
    ["path", { d: "M4 13L20 13L20 15.5L4 15.5Z" }, { r: "press", a: 0.08, o: [12, 12] }],
    ["path", { d: "M4 17.5L20 17.5L20 20L4 20Z" }, { r: "press", a: 0.08, o: [12, 12] }],
    [
      "path",
      {
        d: "M3 12H7.5H12H16.5H21M3 12V16.5M3 12V7.5M21 12V16.5M21 12V7.5M3 16.5V20.4C3 20.7314 3.26863 21 3.6 21H7.5H12H16.5H20.4C20.7314 21 21 20.7314 21 20.4V16.5M3 16.5H7.5H12H16.5H21M21 7.5V3.6C21 3.26863 20.7314 3 20.4 3H16.5H12H7.5H3.6C3.26863 3 3 3.26863 3 3.6V7.5M21 7.5H16.5H12H7.5H3",
        fill: "none",
      },
      { r: "press", a: 0.08, o: [12, 12] },
    ],
    ["path", { d: "M3.5 12L20.5 12" }, { r: "press", a: 0.08, o: [12, 12] }, "cut"],
    ["path", { d: "M3.5 16.5L20.5 16.5" }, { r: "press", a: 0.08, o: [12, 12] }, "cut"],
    ["path", { d: "M20.5 7.5L3.5 7.5" }, { r: "press", a: 0.08, o: [12, 12] }, "cut"],
  ],
});
