import { icon } from "../icon.js";

// Drawn after Simple Icons "mdbook" (CC0-1.0). mdBook is a trademark of its owner.
export const BrandMdbook = icon("BrandMdbook", "brand-mdbook", {
  nodes: [
    ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["path", { d: "M9.5 13V7l2.5 3 2.5-3v6" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.25 3L19 3L19 16L6 16L5.88 16.13L5.38 16.13L5 16.38L5 4.25L5.25 3.63L5.63 3.25Z" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["path", { d: "M6.5 18L19 18L19 21L6.5 21L5.5 20.63L5 19.5L5.38 18.5Z" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20", fill: "none" }, { r: "press", a: 0.05, o: [12, 20] }],
    ["path", { d: "M4.6 17.93L4.73 17.73L5.54 17.19L6.5 17L19.5 17" }, { r: "press", a: 0.05, o: [12, 20] }, "cut"],
    ["path", { d: "M9.5 13V7l2.5 3 2.5-3v6" }, { r: "draw", d: 0.15 }, "cut"],
  ],
});
