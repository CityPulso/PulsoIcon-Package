import { icon } from "../icon.js";

// Adapted from Tabler Icons "filter-bolt" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FunnelBolt = icon("FunnelBolt", "funnel-bolt", {
  nodes: [
    ["path", { d: "M12.991 19.67l-3.991 1.33v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v3" }],
    ["path", { d: "M19 16l-2 3h4l-2 3" }, { r: "flicker" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 5L19 5L19 6.38L18.75 6.88L14 11.75L13.88 19.25L13.5 18.75L12.75 18.63L10 19.63L10 12.25L9.5 11.5L5.13 6.75L5 6.38Z" }],
    ["path", { d: "M12.991 19.67l-3.991 1.33v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v3", fill: "none" }],
    ["path", { d: "M19 16l-2 3h4l-2 3", fill: "none" }, { r: "flicker" }],
  ],
});
