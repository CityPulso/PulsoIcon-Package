import { icon } from "../icon.js";

// Adapted from Tabler Icons "sword-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SwordOff = icon("SwordOff", "sword-off", {
  nodes: [
    ["path", { d: "M11.938 7.937l3.062 -3.937h5v5l-3.928 3.055m-2.259 1.757l-2.813 2.188l-4 4l-3 -3l4 -4l2.19 -2.815" }, { r: "swing", a: 8, o: [5, 19] }],
    ["path", { d: "M6.5 11.5l6 6" }, { r: "swing", a: 8, o: [5, 19] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10.25 11.75L12.25 13.63L12.13 13.88L11.13 14.63L9.38 13L9.5 12.63Z" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M8 14.38L9.63 16L7 18.63L5.38 17Z" }, { r: "swing", a: 8, o: [5, 19] }],
    ["path", { d: "M11.938 7.937l3.062 -3.937h5v5l-3.928 3.055m-2.259 1.757l-2.813 2.188l-4 4l-3 -3l4 -4l2.19 -2.815", fill: "none" }, { r: "swing", a: 8, o: [5, 19] }],
    ["path", { d: "M6.5 11.5l6 6" }, { r: "swing", a: 8, o: [5, 19] }, "line"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
