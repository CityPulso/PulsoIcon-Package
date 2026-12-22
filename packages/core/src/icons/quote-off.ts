import { icon } from "../icon.js";

// Adapted from Tabler Icons "quote-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const QuoteOff = icon("QuoteOff", "quote-off", {
  nodes: [
    ["path", { d: "M10 11h-4a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1m4 4v3c0 2.667 -1.333 4.333 -4 5" }, { r: "pop", d: 0, o: [7, 12] }],
    [
      "path",
      { d: "M19 11h-4m-1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v6c0 .66 -.082 1.26 -.245 1.798m-1.653 2.29c-.571 .4 -1.272 .704 -2.102 .912" },
      { r: "pop", d: 0.1, o: [17, 12] },
    ],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M15 7L18 7L18 10L15 10Z" }, { r: "pop", d: 0.1, o: [17, 12] }],
    ["path", { d: "M6 7.38L8.63 10L6 10Z" }, { r: "pop", d: 0, o: [7, 12] }],
    ["path", { d: "M10 11h-4a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1m4 4v3c0 2.667 -1.333 4.333 -4 5", fill: "none" }, { r: "pop", d: 0, o: [7, 12] }],
    [
      "path",
      { d: "M19 11h-4m-1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v6c0 .66 -.082 1.26 -.245 1.798m-1.653 2.29c-.571 .4 -1.272 .704 -2.102 .912", fill: "none" },
      { r: "pop", d: 0.1, o: [17, 12] },
    ],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
