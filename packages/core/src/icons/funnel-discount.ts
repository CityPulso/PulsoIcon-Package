import { icon } from "../icon.js";

// Adapted from Tabler Icons "filter-discount" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FunnelDiscount = icon("FunnelDiscount", "funnel-discount", {
  nodes: [
    ["path", { d: "M12.705 19.765l-3.705 1.235v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v.5" }],
    ["path", { d: "M16 21l5 -5" }, { r: "draw" }],
    ["path", { d: "M21 21v.01" }, { r: "pop", d: 0.35, o: [21, 21] }],
    ["path", { d: "M16 16v.01" }, { r: "pop", d: 0.25, o: [16, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M5 5L19 5L19 6.38L18.75 6.88L14 11.75L14 12.75L14.25 13.13L13.88 13.25L13.25 13.88L12.88 15L12.88 18.75L12.38 18.75L10 19.63L10 12.25L9.5 11.5L5.13 6.75L5 6.38Z" },
    ],
    ["path", { d: "M12.705 19.765l-3.705 1.235v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v.5", fill: "none" }],
    ["path", { d: "M16 21l5 -5", fill: "none" }, { r: "draw" }],
    ["path", { d: "M21 21v.01", fill: "none" }, { r: "pop", d: 0.35, o: [21, 21] }],
    ["path", { d: "M16 16v.01", fill: "none" }, { r: "pop", d: 0.25, o: [16, 16] }],
  ],
});
