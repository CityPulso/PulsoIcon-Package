import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-stackshare" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandStackshare = icon("BrandStackshare", "brand-stackshare", {
  nodes: [
    ["path", { d: "M17 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", d: 0.3, o: [19, 6] }],
    ["path", { d: "M17 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", d: 0.3, o: [19, 18] }],
    ["path", { d: "M3 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", o: [5, 12] }],
    ["path", { d: "M7 12h3l3.5 6h3.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M17 6h-3.5l-3.5 6" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M19 5L19.63 5.25L20 6L19.75 6.63L19 7L18.38 6.75L18 6L18.25 5.38Z" }, { r: "pop", d: 0.3, o: [19, 6] }],
    ["path", { d: "M5 11L5.63 11.25L6 12L5.75 12.63L5 13L4.38 12.75L4 12L4.25 11.38Z" }, { r: "pop", o: [5, 12] }],
    ["path", { d: "M19 17L19.63 17.25L20 18L19.75 18.63L19 19L18.38 18.75L18 18L18.25 17.38Z" }, { r: "pop", d: 0.3, o: [19, 18] }],
    ["path", { d: "M17 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", d: 0.3, o: [19, 6] }],
    ["path", { d: "M17 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", d: 0.3, o: [19, 18] }],
    ["path", { d: "M3 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", o: [5, 12] }],
    ["path", { d: "M7 12h3l3.5 6h3.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M17 6h-3.5l-3.5 6", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
