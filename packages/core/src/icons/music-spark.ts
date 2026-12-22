import { icon } from "../icon.js";

// Adapted from Tabler Icons "music-spark" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MusicSpark = icon("MusicSpark", "music-spark", {
  nodes: [
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }],
    ["path", { d: "M15.253 14.094c-.833 .214 -1.526 .776 -1.915 1.522" }],
    ["path", { d: "M9 17v-13h10v7.5" }],
    ["path", { d: "M9 8h10" }],
    ["path", { d: "M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5" }, { r: "twinkle", o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 5L18 5L18 7L10 7Z" }],
    ["path", { d: "M6 15L7.13 15.38L7.63 15.88L8 17L7.63 18.13L7.13 18.63L6 19L4.88 18.63L4.38 18.13L4 17L4.38 15.88L4.88 15.38Z" }],
    ["path", { d: "M19 17.75L20.25 19L19 20.25L17.75 19Z" }, { r: "twinkle", o: [19, 19] }],
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0", fill: "none" }],
    ["path", { d: "M8.51 15.46L8.12 14.88" }, undefined, "cut"],
    ["path", { d: "M15.253 14.094c-.833 .214 -1.526 .776 -1.915 1.522", fill: "none" }],
    ["path", { d: "M9 17v-13h10v7.5", fill: "none" }],
    ["path", { d: "M9 8h10", fill: "none" }],
    ["path", { d: "M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5", fill: "none" }, { r: "twinkle", o: [19, 19] }],
  ],
});
