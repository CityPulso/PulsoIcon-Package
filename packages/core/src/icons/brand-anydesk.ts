import { icon } from "../icon.js";

// Drawn after Simple Icons "anydesk" (CC0-1.0). AnyDesk is a trademark of its owner.
export const BrandAnydesk = icon("BrandAnydesk", "brand-anydesk", {
  nodes: [
    ["path", { d: "M8 6l6 6-6 6-6-6z" }, { r: "turn", a: 45, o: [8, 12] }],
    ["path", { d: "M15 6l6 6-6 6" }, { r: "slide", d: 0.1, x: 1, y: 0, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8 7.38L12.63 12L8 16.63L3.38 12Z" }, { r: "turn", a: 45, o: [8, 12] }],
    ["path", { d: "M8 6l6 6-6 6-6-6z", fill: "none" }, { r: "turn", a: 45, o: [8, 12] }],
    ["path", { d: "M15 6l6 6-6 6", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: 0, a: 1.5 }],
  ],
});
