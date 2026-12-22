import { icon } from "../icon.js";

// Drawn after Simple Icons "platzi" (CC0-1.0). Platzi is a trademark of its owner.

export const BrandPlatzi = icon("BrandPlatzi", "brand-platzi", {
  nodes: [["path", { d: "M15 17l-3 3-8-8 8-8 8 8-4.5 4.5L12 13" }, { r: "draw" }]],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 5.38L18.63 12L15.5 15.13L12.5 12.13L12.25 12L11.5 12.13L11 12.75L11.13 13.5L14.13 16.5L12 18.63L5.38 12Z" }, { r: "draw" }],
    ["path", { d: "M15 17l-3 3-8-8 8-8 8 8-4.5 4.5L12 13", fill: "none" }, { r: "draw" }],
    ["path", { d: "M14.97 15.97L12 13" }, { r: "draw" }, "cut"],
  ],
});
