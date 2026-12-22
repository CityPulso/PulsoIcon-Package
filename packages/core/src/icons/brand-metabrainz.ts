import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-metabrainz" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandMetabrainz = icon("BrandMetabrainz", "brand-metabrainz", {
  nodes: [
    ["path", { d: "M3 7v10l7 4v-18l-7 4" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M21 7v10l-7 4v-18l7 4" }, { r: "slide", x: 1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8.88 4.75L9 4.75L9 19.25L4 16.38L4 7.63Z" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M15 4.75L20 7.63L20 16.38L15.13 19.25L15 19.25Z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M3 7v10l7 4v-18l-7 4", fill: "none" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M21 7v10l-7 4v-18l7 4", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
  ],
});
