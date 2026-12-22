import { icon } from "../icon.js";

// Adapted from Tabler Icons "music-cancel" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MusicCancel = icon("MusicCancel", "music-cancel", {
  nodes: [
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }],
    ["path", { d: "M9 17v-13h10v8" }],
    ["path", { d: "M9 8h10" }],
    ["path", { d: "M16 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "pop", o: [19, 19] }],
    ["path", { d: "M17 21l4 -4" }, { r: "draw", d: 0.15, o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 5L18 5L18 7L10 7Z" }],
    ["path", { d: "M6 15L7.13 15.38L7.63 15.88L8 17L7.63 18.13L7.13 18.63L6 19L4.88 18.63L4.38 18.13L4 17L4.38 15.88L4.88 15.38Z" }],
    ["path", { d: "M19 17L19.13 17.13L19.5 17.13L17.13 19.5L17.13 19.13L17 19L17.38 17.88L17.88 17.38Z" }, { r: "pop", o: [19, 19] }],
    ["path", { d: "M20.88 18.5L20.88 18.88L21 19L20.63 20.13L20.13 20.63L19.63 20.88L19.13 20.88L19 21L18.88 20.88L18.5 20.88Z" }, { r: "pop", o: [19, 19] }],
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0", fill: "none" }],
    ["path", { d: "M8.51 15.46L8.12 14.88" }, undefined, "cut"],
    ["path", { d: "M9 17v-13h10v8", fill: "none" }],
    ["path", { d: "M9 8h10", fill: "none" }],
    ["path", { d: "M16 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "pop", o: [19, 19] }],
    ["path", { d: "M17 21l4 -4" }, { r: "draw", d: 0.15, o: [19, 19] }, "cut"],
  ],
});
