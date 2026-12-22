import { icon } from "../icon.js";

// Adapted from Tabler Icons "filter-share" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FunnelShare = icon("FunnelShare", "funnel-share", {
  nodes: [
    ["path", { d: "M12.713 19.762l-3.713 1.238v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v1" }],
    ["path", { d: "M16 22l5 -5" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
    ["path", { d: "M21 21.5v-4.5h-4.5" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5 5L19 5L19 6.38L18.75 6.88L14 11.75L14 13.25L14.5 13.88L14.88 14L14.38 14L13.88 14.25L13.25 14.88L13 15.38L13 15.88L12.88 16L12.88 18.75L12.38 18.75L10 19.63L10 12.25L9.5 11.5L5.13 6.75L5 6.38Z",
      },
    ],
    ["path", { d: "M12.713 19.762l-3.713 1.238v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v1", fill: "none" }],
    ["path", { d: "M16 22l5 -5", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
    ["path", { d: "M21 21.5v-4.5h-4.5", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
  ],
});
