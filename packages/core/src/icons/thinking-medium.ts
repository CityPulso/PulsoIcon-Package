import { icon } from "../icon.js";

// Adapted from Tabler Icons "thinking-medium" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ThinkingMedium = icon("ThinkingMedium", "thinking-medium", {
  nodes: [
    [
      "path",
      { d: "M17 21v-1.25c0 -2.311 .778 -1.92 2.244 -3.749a8 8 0 1 0 -14.244 -5.001q 0 .25 -1.876 3.518a1 1 0 0 0 .876 1.482h2v3a2 2 0 0 0 2 2h3" },
      { r: "wobble", d: 0, a: 3, o: [12, 12] },
    ],
    ["path", { d: "M11 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pulse", d: 0.05, a: 0.25, o: [13, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13 10L13.63 10.25L14 11L13.75 11.63L13 12L12.38 11.75L12 11L12.25 10.38Z" }, { r: "pulse", d: 0.05, a: 0.25, o: [13, 11] }],
    [
      "path",
      { d: "M17 21v-1.25c0 -2.311 .778 -1.92 2.244 -3.749a8 8 0 1 0 -14.244 -5.001q 0 .25 -1.876 3.518a1 1 0 0 0 .876 1.482h2v3a2 2 0 0 0 2 2h3", fill: "none" },
      { r: "wobble", d: 0, a: 3, o: [12, 12] },
    ],
    ["path", { d: "M11 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pulse", d: 0.05, a: 0.25, o: [13, 11] }],
  ],
});
