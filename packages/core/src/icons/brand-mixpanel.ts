import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-mixpanel" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandMixpanel = icon("BrandMixpanel", "brand-mixpanel", {
  nodes: [
    ["path", { d: "M2 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0" }, { r: "pop", o: [4.5, 12] }],
    ["path", { d: "M19 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" }, { r: "pop", d: 0.2, o: [20.5, 12] }],
    ["path", { d: "M11 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", d: 0.1, o: [13, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.5 10.5L5.5 10.88L6 12L5.63 13L4.5 13.5L3.5 13.13L3 12L3.38 11Z" }, { r: "pop", o: [4.5, 12] }],
    ["path", { d: "M13 11L13.63 11.25L14 12L13.75 12.63L13 13L12.38 12.75L12 12L12.25 11.38Z" }, { r: "pop", d: 0.1, o: [13, 12] }],
    ["path", { d: "M2 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0", fill: "none" }, { r: "pop", o: [4.5, 12] }],
    ["path", { d: "M19 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0", fill: "none" }, { r: "pop", d: 0.2, o: [20.5, 12] }],
    ["path", { d: "M11 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", d: 0.1, o: [13, 12] }],
  ],
});
