import { icon } from "../icon.js";

// Drawn after Simple Icons "paysafe" (CC0-1.0). Paysafe is a trademark of its owner.
export const BrandPaysafe = icon("BrandPaysafe", "brand-paysafe", {
  nodes: [
    ["path", { d: "M2 12l4.5-4.5L11 12l-4.5 4.5z" }, { r: "press", a: 0.06, o: [6.5, 12] }],
    ["path", { d: "M12.5 7.5 17 12l-4.5 4.5" }, { r: "slide", d: 0.08, x: 1, a: 1, o: [14.75, 12] }],
    ["path", { d: "M17.5 7.5 22 12l-4.5 4.5" }, { r: "slide", d: 0.16, x: 1, a: 1, o: [19.75, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.5 8.88L9.63 12L6.5 15.13L3.38 12Z" }, { r: "press", a: 0.06, o: [6.5, 12] }],
    ["path", { d: "M2 12l4.5-4.5L11 12l-4.5 4.5z", fill: "none" }, { r: "press", a: 0.06, o: [6.5, 12] }],
    ["path", { d: "M12.5 7.5 17 12l-4.5 4.5", fill: "none" }, { r: "slide", d: 0.08, x: 1, a: 1, o: [14.75, 12] }],
    ["path", { d: "M17.5 7.5 22 12l-4.5 4.5", fill: "none" }, { r: "slide", d: 0.16, x: 1, a: 1, o: [19.75, 12] }],
  ],
});
