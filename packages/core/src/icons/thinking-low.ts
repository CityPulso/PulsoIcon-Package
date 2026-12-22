import { icon } from "../icon.js";

// Adapted from Tabler Icons "thinking-low" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ThinkingLow = icon("ThinkingLow", "thinking-low", {
  nodes: [
    [
      "path",
      { d: "M17 21v-1.25c0 -2.311 .778 -1.92 2.244 -3.749a8 8 0 1 0 -14.244 -5.001q 0 .25 -1.876 3.518a1 1 0 0 0 .876 1.482h2v3a2 2 0 0 0 2 2h3" },
      { r: "wobble", d: 0, a: 3, o: [12, 12] },
    ],
    ["path", { d: "M12 11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }, { r: "pulse", d: 0.05, a: 0.4, o: [13, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.88 4.13L15.13 4.38L15.88 4.75L16.63 5.38L18.13 6.25L18.5 7.13L19.75 9.13L19.75 12L19.88 12.25L18.38 15.5L16.63 17.25L16.25 17.88L16 18.63L16 20.88L12 20.88L11.88 20.5L11.25 20L7.88 20L7.5 19.88L7.13 19.5L7 19.13L7 15.75L6.88 15.5L6.25 15L4 15L4.88 13.63L6 11.38L6.75 8L7.13 7.38L8.88 5.38L10.63 4.63L11.25 4.5Z",
      },
      { r: "wobble", d: 0, a: 3, o: [12, 12] },
    ],
    [
      "path",
      { d: "M17 21v-1.25c0 -2.311 .778 -1.92 2.244 -3.749a8 8 0 1 0 -14.244 -5.001q 0 .25 -1.876 3.518a1 1 0 0 0 .876 1.482h2v3a2 2 0 0 0 2 2h3", fill: "none" },
      { r: "wobble", d: 0, a: 3, o: [12, 12] },
    ],
    ["path", { d: "M12 11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }, { r: "pulse", d: 0.05, a: 0.4, o: [13, 11] }, "cut"],
  ],
});
