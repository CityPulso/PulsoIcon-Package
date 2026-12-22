import { icon } from "../icon.js";

// Adapted from Tabler Icons "ruler-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const RulerOff = icon("RulerOff", "ruler-off", {
  nodes: [
    ["path", { d: "M8 4h11a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-4m-3.713 .299a1 1 0 0 0 -.287 .701v7a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-14c0 -.284 .118 -.54 .308 -.722" }],
    ["path", { d: "M4 8h2" }, { r: "growX", o: [4, 8] }],
    ["path", { d: "M4 12h3" }, { r: "growX", d: 0.06, o: [4, 12] }],
    ["path", { d: "M4 16h2" }, { r: "growX", d: 0.12, o: [4, 16] }],
    ["path", { d: "M12 4v3" }, { r: "grow", d: 0.06, o: [12, 4] }],
    ["path", { d: "M16 4v2" }, { r: "grow", d: 0.12, o: [16, 4] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.88 8.38L10 11.38L10 19L5 19L5 17L6.25 17L7 16.25L7 15.75L6.5 15.13L6.25 15L5 15L5 13L7.25 13L8 12.25L7.88 11.5L7.25 11L5 11L5 9L6.25 9Z" }],
    [
      "path",
      { d: "M8 4h11a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-4m-3.713 .299a1 1 0 0 0 -.287 .701v7a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-14c0 -.284 .118 -.54 .308 -.722", fill: "none" },
    ],
    ["path", { d: "M11.04 11.71L11 12.75" }, undefined, "cut"],
    ["path", { d: "M4 8h2", fill: "none" }, { r: "growX", o: [4, 8] }],
    ["path", { d: "M4 12h3" }, { r: "growX", d: 0.06, o: [4, 12] }, "line"],
    ["path", { d: "M4 16h2", fill: "none" }, { r: "growX", d: 0.12, o: [4, 16] }],
    ["path", { d: "M4.5 16L6 16" }, { r: "growX", d: 0.12, o: [4, 16] }, "cut"],
    ["path", { d: "M12 4v3", fill: "none" }, { r: "grow", d: 0.06, o: [12, 4] }],
    ["path", { d: "M16 4v2", fill: "none" }, { r: "grow", d: 0.12, o: [16, 4] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
