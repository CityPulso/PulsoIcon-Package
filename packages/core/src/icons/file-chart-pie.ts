import { icon } from "../icon.js";

export const FileChartPie = icon("FileChartPie", "file-chart-pie", {
  nodes: [
    ["path", { d: "M15.941 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.512" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M4.017 11.512a6 6 0 1 0 8.466 8.475" }, { r: "spin", d: 0.1, a: 90, o: [8, 16] }],
    [
      "path",
      { d: "M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z" },
      { r: "slide", d: 0.1, x: 1, y: -1, a: 1.5, o: [10.964, 13.036] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M15 3.38L18.63 7L15 7Z" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M9 11.13L9.63 11.25L10.88 11.88L11.5 12.38L12.13 13.13L12.75 14.38L12.88 15L9 15Z" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 1.5, o: [10.964, 13.036] }],
    [
      "path",
      { d: "M15.941 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.512", fill: "none" },
      { r: "press", a: 0.04, o: [12, 22] },
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", fill: "none" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M4.017 11.512a6 6 0 1 0 8.466 8.475", fill: "none" }, { r: "spin", d: 0.1, a: 90, o: [8, 16] }],
    [
      "path",
      { d: "M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z", fill: "none" },
      { r: "slide", d: 0.1, x: 1, y: -1, a: 1.5, o: [10.964, 13.036] },
    ],
  ],
});
