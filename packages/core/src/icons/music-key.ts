import { icon } from "../icon.js";

// Adapted from Tabler Icons "music-key" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MusicKey = icon("MusicKey", "music-key", {
  nodes: [
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }],
    ["path", { d: "M14.626 14.332c-.751 .388 -1.318 1.083 -1.532 1.92" }],
    ["path", { d: "M9 17v-13h10v7.085" }],
    ["path", { d: "M9 8h10" }],
    ["path", { d: "M17 20l-1 -1" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M18.586 18.414a2 2 0 0 0 2.828 -2.828a2 2 0 1 0 -2.828 2.828" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M14 21l1 1l3.5 -3.5" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 5L18 5L18 7L10 7Z" }],
    ["path", { d: "M6 15L7.13 15.38L7.63 15.88L8 17L7.63 18.13L7.13 18.63L6 19L4.88 18.63L4.38 18.13L4 17L4.38 15.88L4.88 15.38Z" }],
    ["path", { d: "M19.88 16L20.63 16.25L20.88 16.63L20.88 17.38L20.38 17.88L19.63 17.88L19.38 17.75L19 17L19.25 16.25Z" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0", fill: "none" }],
    ["path", { d: "M8.51 15.46L8.12 14.88" }, undefined, "cut"],
    ["path", { d: "M14.626 14.332c-.751 .388 -1.318 1.083 -1.532 1.92", fill: "none" }],
    ["path", { d: "M9 17v-13h10v7.085", fill: "none" }],
    ["path", { d: "M9 8h10", fill: "none" }],
    ["path", { d: "M17 20l-1 -1", fill: "none" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M18.586 18.414a2 2 0 0 0 2.828 -2.828a2 2 0 1 0 -2.828 2.828", fill: "none" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M14 21l1 1l3.5 -3.5", fill: "none" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
  ],
});
