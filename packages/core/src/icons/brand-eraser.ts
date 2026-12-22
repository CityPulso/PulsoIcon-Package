import { icon } from "../icon.js";

// Drawn after Simple Icons "eraser" (CC0-1.0). Eraser is a trademark of its owner.
export const BrandEraser = icon("BrandEraser", "brand-eraser", {
  nodes: [
    ["path", { d: "M6 7h6l-2 10H4z" }, { r: "shake", a: 1.2 }],
    ["path", { d: "M15 7h6l-2 10h-6z" }, { r: "shake", d: 0.05, a: 1.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.88 8L10.75 8L9.13 16L5.25 16Z" }, { r: "shake", a: 1.2 }],
    ["path", { d: "M15.88 8L19.75 8L18.13 16L14.25 16Z" }, { r: "shake", d: 0.05, a: 1.2 }],
    ["path", { d: "M6 7h6l-2 10H4z", fill: "none" }, { r: "shake", a: 1.2 }],
    ["path", { d: "M15 7h6l-2 10h-6z", fill: "none" }, { r: "shake", d: 0.05, a: 1.2 }],
  ],
});
