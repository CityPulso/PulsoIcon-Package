import { icon } from "../icon.js";

// Drawn after Simple Icons "polygon" (CC0-1.0). Polygon is a trademark of its owner.

export const BrandPolygon = icon("BrandPolygon", "brand-polygon", {
  nodes: [
    ["path", { d: "M10.9 13.5v3.25L7 19l-3.9-2.25v-4.5L7 10l2 1.15" }, { r: "slide", x: 1, y: -1, a: 0.6 }],
    ["path", { d: "M13.1 10.5V7.25L17 5l3.9 2.25v4.5L17 14l-2-1.15" }, { r: "slide", x: -1, y: 1, a: 0.6 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M17 6.13L19.88 7.88L19.88 11.13L17 12.88L15.38 11.88L14.75 11.88L14.63 12L13.88 11.13L14.13 10.75L14.13 7.88Z" }, { r: "slide", x: -1, y: 1, a: 0.6 }],
    ["path", { d: "M7 11.13L8.63 12.13L9.25 12.13L9.38 12L10.13 12.88L9.88 13.25L9.88 16.13L7 17.88L4.13 16.13L4.13 12.88Z" }, { r: "slide", x: 1, y: -1, a: 0.6 }],
    ["path", { d: "M10.9 13.5v3.25L7 19l-3.9-2.25v-4.5L7 10l2 1.15", fill: "none" }, { r: "slide", x: 1, y: -1, a: 0.6 }],
    ["path", { d: "M13.1 10.5V7.25L17 5l3.9 2.25v4.5L17 14l-2-1.15", fill: "none" }, { r: "slide", x: -1, y: 1, a: 0.6 }],
  ],
});
