import { icon } from "../icon.js";

// Adapted from Tabler Icons "dual-screen" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DualScreen = icon("DualScreen", "dual-screen", {
  nodes: [
    ["path", { d: "M5 4l8 3v15l-8 -3l0 -15" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M13 19h6v-15h-14" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10.5 5L18 5L18 18L14 18L14 6.75L13.5 6.13Z" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M6 5.5L12 7.75L12 20.5L6 18.25Z" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M5 4l8 3v15l-8 -3l0 -15", fill: "none" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M6.37 4.51L13 7L13 19" }, { r: "slide", x: -1, a: 1.5 }, "cut"],
    ["path", { d: "M13 19h6v-15h-14", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
