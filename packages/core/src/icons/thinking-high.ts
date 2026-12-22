import { icon } from "../icon.js";

// Adapted from Tabler Icons "thinking-high" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ThinkingHigh = icon("ThinkingHigh", "thinking-high", {
  nodes: [
    [
      "path",
      { d: "M17 21v-1.25c0 -2.311 .778 -1.92 2.244 -3.749a8 8 0 1 0 -14.244 -5.001q 0 .25 -1.876 3.518a1 1 0 0 0 .876 1.482h2v3a2 2 0 0 0 2 2h3" },
      { r: "wobble", d: 0, a: 3, o: [12, 12] },
    ],
    ["path", { d: "M9 11a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" }, { r: "pulse", d: 0.05, a: 0.12, o: [13, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M13 8L13.13 8.13L14.13 8.25L15.13 8.88L15.75 9.88L15.88 10.88L16 11L15.88 11.13L15.75 12.13L15.13 13.13L14.13 13.75L13.13 13.88L13 14L12.88 13.88L11.88 13.75L10.88 13.13L10.25 12.13L10.13 11.13L10 11L10.13 10.88L10.25 9.88L10.88 8.88L11.88 8.25L12.88 8.13Z",
      },
      { r: "pulse", d: 0.05, a: 0.12, o: [13, 11] },
    ],
    [
      "path",
      { d: "M17 21v-1.25c0 -2.311 .778 -1.92 2.244 -3.749a8 8 0 1 0 -14.244 -5.001q 0 .25 -1.876 3.518a1 1 0 0 0 .876 1.482h2v3a2 2 0 0 0 2 2h3", fill: "none" },
      { r: "wobble", d: 0, a: 3, o: [12, 12] },
    ],
    ["path", { d: "M9 11a4 4 0 1 0 8 0a4 4 0 1 0 -8 0", fill: "none" }, { r: "pulse", d: 0.05, a: 0.12, o: [13, 11] }],
  ],
});
