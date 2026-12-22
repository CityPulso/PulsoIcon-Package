import { icon } from "../icon.js";

// Drawn after Simple Icons "pioneerdj" (CC0-1.0). Pioneer DJ is a trademark of its owner.

export const BrandPioneerDj = icon("BrandPioneerDj", "brand-pioneer-dj", {
  nodes: [
    ["path", { d: "M3.5 18L6 6h3.5c3 0 4.5 2 4 5-.5 4-3 7-6.5 7z" }, { r: "draw" }],
    ["path", { d: "M20.5 6l-2.3 11c-.4 2-1.7 3-3.7 3h-1" }, { r: "draw", d: 0.2 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M3.5 18L6 6h3.5c3 0 4.5 2 4 5-.5 4-3 7-6.5 7z", fill: "none" }, { r: "draw" }],
    ["path", { d: "M20.5 6l-2.3 11c-.4 2-1.7 3-3.7 3h-1", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
