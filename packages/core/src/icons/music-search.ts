import { icon } from "../icon.js";

// Adapted from Tabler Icons "music-search" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MusicSearch = icon("MusicSearch", "music-search", {
  nodes: [
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }],
    ["path", { d: "M9 17v-13h10v7" }],
    ["path", { d: "M9 8h10" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8" }, { r: "tilt", o: [18, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 5L18 5L18 7L10 7Z" }],
    ["path", { d: "M6 15L7.13 15.38L7.63 15.88L8 17L7.63 18.13L7.13 18.63L6 19L4.88 18.63L4.38 18.13L4 17L4.38 15.88L4.88 15.38Z" }],
    ["path", { d: "M18 16L19.13 16.38L19.63 16.88L20 18L19.63 19.13L19.13 19.63L18 20L16.88 19.63L16.38 19.13L16 18L16.38 16.88L16.88 16.38Z" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0", fill: "none" }],
    ["path", { d: "M8.51 15.46L8.12 14.88" }, undefined, "cut"],
    ["path", { d: "M9 17v-13h10v7", fill: "none" }],
    ["path", { d: "M9 8h10", fill: "none" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8", fill: "none" }, { r: "tilt", o: [18, 18] }],
  ],
});
