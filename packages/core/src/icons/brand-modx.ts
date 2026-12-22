import { icon } from "../icon.js";

// Drawn after Simple Icons "modx" (CC0-1.0). MODX is a trademark of its owner.
export const BrandModx = icon("BrandModx", "brand-modx", {
  svg: { r: "spin", a: 90, o: [12, 12] },
  nodes: [
    ["path", { d: "M3 3h12l-6 7z" }],
    ["path", { d: "M21 3v12l-7-6z" }],
    ["path", { d: "M21 21H9l6-7z" }],
    ["path", { d: "M3 21V9l7 6z" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.13 4L12.88 4L9 8.38Z" }],
    ["path", { d: "M20 5.13L20 12.88L15.63 9Z" }],
    ["path", { d: "M4 11.13L8.38 15L4 18.88Z" }],
    ["path", { d: "M15 15.63L18.88 20L11.13 20Z" }],
    ["path", { d: "M3 3h12l-6 7z", fill: "none" }],
    ["path", { d: "M21 3v12l-7-6z", fill: "none" }],
    ["path", { d: "M21 21H9l6-7z", fill: "none" }],
    ["path", { d: "M3 21V9l7 6z", fill: "none" }],
  ],
});
