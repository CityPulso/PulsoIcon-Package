import { icon } from "../icon.js";

// Adapted from Tabler Icons "cube-unfolded" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CubeUnfolded = icon("CubeUnfolded", "cube-unfolded", {
  nodes: [
    ["path", { d: "M2 15h10v5h5v-5h5v-5h-10v-5h-5v5h-5l0 5" }, { r: "pulse", a: 0.05, o: [12, 12.5] }],
    ["path", { d: "M7 15v-5h5v5h5v-5" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8 6L11 6L11 9L8 9Z" }, { r: "pulse", a: 0.05, o: [12, 12.5] }],
    ["path", { d: "M3 11L6 11L6 14L3 14Z" }, { r: "pulse", a: 0.05, o: [12, 12.5] }],
    ["path", { d: "M8 11L11 11L11 14L8 14Z" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M13 11L16 11L16 14L13 14Z" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M18 11L21 11L21 14L18 14Z" }, { r: "pulse", a: 0.05, o: [12, 12.5] }],
    ["path", { d: "M13 16L16 16L16 19L13 19Z" }, { r: "pulse", a: 0.05, o: [12, 12.5] }],
    ["path", { d: "M2 15h10v5h5v-5h5v-5h-10v-5h-5v5h-5l0 5", fill: "none" }, { r: "pulse", a: 0.05, o: [12, 12.5] }],
    ["path", { d: "M7 15v-5h5v5h5v-5" }, { r: "draw", d: 0.1 }, "cut"],
  ],
});
