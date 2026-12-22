import { icon } from "../icon.js";

// Adapted from Tabler Icons "filter-dollar" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FunnelDollar = icon("FunnelDollar", "funnel-dollar", {
  nodes: [
    ["path", { d: "M13.25 19.583l-4.25 1.417v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414" }],
    ["path", { d: "M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 21v1m0 -8v1" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 5L19 5L19 6.38L18.75 6.88L14 11.75L14 12.88L13.88 13L13.88 18.88L13.5 18.63L12.75 18.63L10 19.63L10 12.25L9.5 11.5L5.13 6.75L5 6.38Z" }],
    ["path", { d: "M13.25 19.583l-4.25 1.417v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414", fill: "none" }],
    ["path", { d: "M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 21v 1", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 14v 1", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
