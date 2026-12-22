import { icon } from "../icon.js";

// Adapted from Tabler Icons "home-2" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const House2 = icon("House2", "house-2", {
  nodes: [
    ["path", { d: "M5 12l-2 0l9 -9l9 9l-2 0" }, { r: "bounce", y: -1, a: 1, o: [12, 7.5] }],
    ["path", { d: "M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" }],
    ["path", { d: "M10 12h4v4h-4l0 -4" }, { r: "pop", d: 0.15, o: [12, 14] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 4.38L18.63 11L18 11.75L18 19.13L17.88 19.5L17.5 19.88L17.13 20L6.88 20L6.5 19.88L6.13 19.5L6 19.13L6 11.75L5.38 11Z" }],
    ["path", { d: "M11 13L13 13L13 15L11 15Z" }, { r: "pop", d: 0.15, o: [12, 14] }],
    ["path", { d: "M5 12l-2 0l9 -9l9 9l-2 0", fill: "none" }, { r: "bounce", y: -1, a: 1, o: [12, 7.5] }],
    ["path", { d: "M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7", fill: "none" }],
    ["path", { d: "M10 12h4v4h-4l0 -4" }, { r: "pop", d: 0.15, o: [12, 14] }, "cut"],
  ],
});
