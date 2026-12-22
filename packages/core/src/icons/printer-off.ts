import { icon } from "../icon.js";

// Adapted from Tabler Icons "printer-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PrinterOff = icon("PrinterOff", "printer-off", {
  nodes: [
    ["path", { d: "M20.412 16.416c.363 -.362 .588 -.863 .588 -1.416v-4a2 2 0 0 0 -2 -2h-6m-4 0h-4a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2" }],
    ["path", { d: "M17 9v-4a2 2 0 0 0 -2 -2h-6c-.551 0 -1.05 .223 -1.412 .584m-.588 3.416v2" }],
    ["path", { d: "M17 17v2a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2h4" }, { r: "slide", x: 0, y: 1, a: 1.5, o: [12, 17] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.88 10L8.63 10L10.63 12L8.38 12L7.13 12.63L6.63 13.13L6.13 14L6 14.38L6 16L4.88 16L4.5 15.88L4.13 15.5L4 15.13L4 10.88L4.13 10.5L4.5 10.13Z" }],
    [
      "path",
      { d: "M8.88 14L12.63 14L16 17.38L16 19.13L15.88 19.5L15.5 19.88L15.13 20L8.88 20L8.5 19.88L8.13 19.5L8 19.13L8 14.88L8.13 14.5L8.5 14.13Z" },
      { r: "slide", x: 0, y: 1, a: 1.5, o: [12, 17] },
    ],
    ["path", { d: "M20.412 16.416c.363 -.362 .588 -.863 .588 -1.416v-4a2 2 0 0 0 -2 -2h-6m-4 0h-4a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2", fill: "none" }],
    ["path", { d: "M8.25 9L7 9" }, undefined, "cut"],
    ["path", { d: "M17 9v-4a2 2 0 0 0 -2 -2h-6c-.551 0 -1.05 .223 -1.412 .584m-.588 3.416v2" }, undefined, "line"],
    ["path", { d: "M17 17v2a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2h4", fill: "none" }, { r: "slide", x: 0, y: 1, a: 1.5, o: [12, 17] }],
    ["path", { d: "M17 17.75L17 18.75" }, { r: "slide", x: 0, y: 1, a: 1.5, o: [12, 17] }, "cut"],
    ["path", { d: "M7 17L7.04 14.61L7.34 13.89L7.89 13.34L8.61 13.04L9 13L12.25 13" }, { r: "slide", x: 0, y: 1, a: 1.5, o: [12, 17] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
