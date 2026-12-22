import { icon } from "../icon.js";

// Drawn after Simple Icons "plane" (CC0-1.0). Plane is a trademark of its owner.

export const BrandPlane = icon("BrandPlane", "brand-plane", {
  nodes: [
    ["path", { d: "M2 6.5l5 2.5v9l-5-2.5z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M9.5 6.5l5 2.5v9l-5-2.5z" }, { r: "slide", x: 1, a: 1.5, d: 0.08 }],
    ["path", { d: "M17 6.5l5 2.5v9l-5-2.5z" }, { r: "slide", x: 1, a: 1.5, d: 0.16 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3 8.13L6 9.63L6 16.38L3 14.88Z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M10.5 8.13L13.5 9.63L13.5 16.38L10.5 14.88Z" }, { r: "slide", x: 1, a: 1.5, d: 0.08 }],
    ["path", { d: "M18 8.13L21 9.63L21 16.38L18 14.88Z" }, { r: "slide", x: 1, a: 1.5, d: 0.16 }],
    ["path", { d: "M2 6.5l5 2.5v9l-5-2.5z", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M9.5 6.5l5 2.5v9l-5-2.5z", fill: "none" }, { r: "slide", x: 1, a: 1.5, d: 0.08 }],
    ["path", { d: "M17 6.5l5 2.5v9l-5-2.5z", fill: "none" }, { r: "slide", x: 1, a: 1.5, d: 0.16 }],
  ],
});
