import { icon } from "../icon.js";

// Adapted from Tabler Icons "seedling-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SeedlingOff = icon("SeedlingOff", "seedling-off", {
  nodes: [
    ["path", { d: "M11.412 7.407a6.025 6.025 0 0 0 -2.82 -2.82m-4.592 -.587h-1v2a6 6 0 0 0 6 6h3" }, { r: "sway", a: 6, o: [12, 20] }],
    ["path", { d: "M12 14a6 6 0 0 1 .255 -1.736m1.51 -2.514a5.981 5.981 0 0 1 4.235 -1.75h3v1c0 2.158 -1.14 4.05 -2.85 5.107m-3.15 .893h-3" }, { r: "sway", a: 6, o: [12, 20] }],
    ["path", { d: "M12 20v-8" }, { r: "grow", o: [12, 20] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 5.38L9.63 11L7.88 10.88L7.13 10.63L6 10L5 9L4.38 7.88L4.13 7.13L4.13 6.5L4 6.38Z" }, { r: "sway", a: 6, o: [12, 20] }],
    ["path", { d: "M11.412 7.407a6.025 6.025 0 0 0 -2.82 -2.82m-4.592 -.587h-1v2a6 6 0 0 0 6 6h3", fill: "none" }, { r: "sway", a: 6, o: [12, 20] }],
    [
      "path",
      { d: "M12 14a6 6 0 0 1 .255 -1.736m1.51 -2.514a5.981 5.981 0 0 1 4.235 -1.75h3v1c0 2.158 -1.14 4.05 -2.85 5.107m-3.15 .893h-3", fill: "none" },
      { r: "sway", a: 6, o: [12, 20] },
    ],
    ["path", { d: "M12 20v-8", fill: "none" }, { r: "grow", o: [12, 20] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
