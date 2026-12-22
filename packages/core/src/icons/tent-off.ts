import { icon } from "../icon.js";

// Adapted from Tabler Icons "tent-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TentOff = icon("TentOff", "tent-off", {
  nodes: [
    ["path", { d: "M11 14l4 6h5m-2.863 -6.868l-5.137 -9.132l-1.44 2.559m-1.44 2.563l-6.12 10.878h6l4 -6" }, { r: "jelly", o: [12, 20] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.38 10.75L12.13 13.5L12 13.63L11.25 13L10.75 13L10.13 13.5L10 14.25L10.75 15.5L9 18.25L8.63 18.63L8.5 19L4.75 19Z" }, { r: "jelly", o: [12, 20] }],
    ["path", { d: "M13.5 15L17.63 19L15.5 19L15.38 18.63L13.5 16L13.25 15.5Z" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M11 14l4 6h5m-2.863 -6.868l-5.137 -9.132l-1.44 2.559m-1.44 2.563l-6.12 10.878h6l4 -6", fill: "none" }, { r: "jelly", o: [12, 20] }],
    ["path", { d: "M11 14L12.38 16.07" }, { r: "jelly", o: [12, 20] }, "cut"],
    ["path", { d: "M11.62 16.07L13 14" }, { r: "jelly", o: [12, 20] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
