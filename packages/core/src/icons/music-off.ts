import { icon } from "../icon.js";

// Adapted from Tabler Icons "music-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MusicOff = icon("MusicOff", "music-off", {
  nodes: [
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "bounce", y: -1, a: 1, o: [6, 17] }],
    ["path", { d: "M14.42 14.45a3 3 0 1 0 4.138 4.119" }, { r: "bounce", d: 0.15, y: -1, a: 1, o: [16, 17] }],
    ["path", { d: "M9 17v-8m0 -4v-1h10v11" }, { r: "sway", a: 3, o: [12, 12] }],
    ["path", { d: "M12 8h7" }, { r: "sway", a: 3, o: [12, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 15L7.13 15.38L7.63 15.88L8 17L7.63 18.13L7.13 18.63L6 19L4.88 18.63L4.38 18.13L4 17L4.38 15.88L4.88 15.38Z" }, { r: "bounce", y: -1, a: 1, o: [6, 17] }],
    [
      "path",
      { d: "M14.38 15.88L17.13 18.63L16.5 18.88L15.38 18.88L14.88 18.63L14.38 18.13L14.13 17.63L14.13 16.88L14 16.75Z" },
      { r: "bounce", d: 0.15, y: -1, a: 1, o: [16, 17] },
    ],
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "bounce", y: -1, a: 1, o: [6, 17] }],
    ["path", { d: "M8.51 15.46L8.12 14.88" }, { r: "bounce", y: -1, a: 1, o: [6, 17] }, "cut"],
    ["path", { d: "M14.42 14.45a3 3 0 1 0 4.138 4.119", fill: "none" }, { r: "bounce", d: 0.15, y: -1, a: 1, o: [16, 17] }],
    ["path", { d: "M9 17v-8m0 -4v-1h10v11", fill: "none" }, { r: "sway", a: 3, o: [12, 12] }],
    ["path", { d: "M12 8h7", fill: "none" }, { r: "sway", a: 3, o: [12, 12] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
