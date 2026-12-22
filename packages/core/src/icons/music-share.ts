import { icon } from "../icon.js";

// Adapted from Tabler Icons "music-share" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MusicShare = icon("MusicShare", "music-share", {
  nodes: [
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }],
    ["path", { d: "M9 17v-13h10v9" }],
    ["path", { d: "M9 8h10" }],
    ["path", { d: "M16 22l5 -5" }, { r: "slide", x: 1, y: -1, a: 1.5, o: [18.5, 19.5] }],
    ["path", { d: "M21 21.5v-4.5h-4.5" }, { r: "slide", x: 1, y: -1, a: 1.5, o: [18.5, 19.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 5L18 5L18 7L10 7Z" }],
    ["path", { d: "M6 15L7.13 15.38L7.63 15.88L8 17L7.63 18.13L7.13 18.63L6 19L4.88 18.63L4.38 18.13L4 17L4.38 15.88L4.88 15.38Z" }],
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0", fill: "none" }],
    ["path", { d: "M8.51 15.46L8.12 14.88" }, undefined, "cut"],
    ["path", { d: "M9 17v-13h10v9", fill: "none" }],
    ["path", { d: "M9 8h10", fill: "none" }],
    ["path", { d: "M16 22l5 -5", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5, o: [18.5, 19.5] }],
    ["path", { d: "M21 21.5v-4.5h-4.5", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5, o: [18.5, 19.5] }],
  ],
});
