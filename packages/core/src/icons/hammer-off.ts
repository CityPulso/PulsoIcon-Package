import { icon } from "../icon.js";

// Adapted from Tabler Icons "hammer-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HammerOff = icon("HammerOff", "hammer-off", {
  nodes: [
    ["path", { d: "M10.698 10.72l-6.668 6.698a2.091 2.091 0 0 0 0 2.967a2.11 2.11 0 0 0 2.976 0l6.696 -6.676" }, { r: "swing", a: -15, o: [5, 19] }],
    ["path", { d: "M18.713 14.702l2 -2a1 1 0 0 0 0 -1.414l-7.586 -7.586a1 1 0 0 0 -1.414 0l-2 2" }, { r: "swing", a: -15, o: [5, 19] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10.75 12.13L12.25 13.75L6.25 19.75L5.63 20L5 19.88L4.5 19.38L4.5 18.5L4.63 18.25Z" }, { r: "swing", a: -15, o: [5, 19] }],
    ["path", { d: "M10.698 10.72l-6.668 6.698a2.091 2.091 0 0 0 0 2.967a2.11 2.11 0 0 0 2.976 0l6.696 -6.676", fill: "none" }, { r: "swing", a: -15, o: [5, 19] }],
    ["path", { d: "M18.713 14.702l2 -2a1 1 0 0 0 0 -1.414l-7.586 -7.586a1 1 0 0 0 -1.414 0l-2 2", fill: "none" }, { r: "swing", a: -15, o: [5, 19] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
