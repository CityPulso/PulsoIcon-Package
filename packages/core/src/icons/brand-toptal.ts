import { icon } from "../icon.js";

// Drawn after Simple Icons "toptal" (CC0-1.0). Toptal is a trademark of its owner.

export const BrandToptal = icon("BrandToptal", "brand-toptal", {
  nodes: [
    ["path", { d: "M11 2.5L9 4.5l3.5 3.5L7 13.5l6 6 4.5-4.5-6-6" }, { r: "draw" }],
    ["path", { d: "M12.5 21.5l1.5-1.5" }, { r: "draw", d: 0.3 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M11.5 10.38L16.13 15L13 18.13L8.38 13.5Z" }, { r: "draw" }],
    ["path", { d: "M11 2.5L9 4.5l3.5 3.5L7 13.5l6 6 4.5-4.5-6-6", fill: "none" }, { r: "draw" }],
    ["path", { d: "M12.5 21.5l1.5-1.5", fill: "none" }, { r: "draw", d: 0.3 }],
  ],
});
