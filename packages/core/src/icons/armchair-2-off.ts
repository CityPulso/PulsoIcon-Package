import { icon } from "../icon.js";

// Adapted from Tabler Icons "armchair-2-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Armchair2Off = icon("Armchair2Off", "armchair-2-off", {
  nodes: [
    ["path", { d: "M5 10v-4a3 3 0 0 1 .128 -.869m2.038 -2.013c.264 -.078 .544 -.118 .834 -.118h8a3 3 0 0 1 3 3v4" }, { r: "press", a: 0.08, o: [12, 21] }],
    ["path", { d: "M16.124 12.145a3 3 0 1 1 3.756 3.724m-.88 3.131h-14v-3a3 3 0 1 1 3 -3v2" }, { r: "press", a: 0.08, o: [12, 21] }],
    ["path", { d: "M8 12h4" }, { r: "press", a: 0.08, o: [12, 21] }],
    ["path", { d: "M7 19v2" }, { r: "press", a: 0.08, o: [12, 21] }],
    ["path", { d: "M17 19v2" }, { r: "press", a: 0.08, o: [12, 21] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.5 11.13L5.75 11.25L6.63 11.88L7 13.13L7 15.25L7.5 15.88L8.25 16L8.88 15.5L9 15.25L9 13L11.63 13L16.63 18L6 18L6 15.75L5.88 15.5L5 14.88L3.88 14.63L3.38 14L3.13 13.38L3.13 12.5L3.38 12L3.63 11.63Z",
      },
      { r: "press", a: 0.08, o: [12, 21] },
    ],
    ["path", { d: "M5 10v-4a3 3 0 0 1 .128 -.869m2.038 -2.013c.264 -.078 .544 -.118 .834 -.118h8a3 3 0 0 1 3 3v4", fill: "none" }, { r: "press", a: 0.08, o: [12, 21] }],
    ["path", { d: "M16.124 12.145a3 3 0 1 1 3.756 3.724m-.88 3.131h-14v-3a3 3 0 1 1 3 -3v2", fill: "none" }, { r: "press", a: 0.08, o: [12, 21] }],
    ["path", { d: "M7.78 12.29L8 13L8 15" }, { r: "press", a: 0.08, o: [12, 21] }, "cut"],
    ["path", { d: "M8 12h4", fill: "none" }, { r: "press", a: 0.08, o: [12, 21] }],
    ["path", { d: "M10.25 12L11.25 12" }, { r: "press", a: 0.08, o: [12, 21] }, "cut"],
    ["path", { d: "M7 19v2", fill: "none" }, { r: "press", a: 0.08, o: [12, 21] }],
    ["path", { d: "M17 19v2", fill: "none" }, { r: "press", a: 0.08, o: [12, 21] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
