import { icon } from "../icon.js";

// Adapted from Tabler Icons "filter-pause" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FunnelPause = icon("FunnelPause", "funnel-pause", {
  nodes: [
    ["path", { d: "M12.97 19.677l-3.97 1.323v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v1.5" }],
    ["path", { d: "M17 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M5 5L19 5L19 6.38L18.75 6.88L14 11.75L14 13.75L14.63 14.5L14.25 14.88L13.88 16L13.88 19.25L13.5 18.75L12.75 18.63L10 19.63L10 12.25L9.5 11.5L5.13 6.75L5 6.38Z" },
    ],
    ["path", { d: "M12.97 19.677l-3.97 1.323v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v1.5", fill: "none" }],
    ["path", { d: "M17 17v5", fill: "none" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5", fill: "none" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
});
