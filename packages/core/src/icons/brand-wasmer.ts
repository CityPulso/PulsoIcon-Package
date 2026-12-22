import { icon } from "../icon.js";

// Drawn after Simple Icons "wasmer" (CC0-1.0). Wasmer is a trademark of its owner.
export const BrandWasmer = icon("BrandWasmer", "brand-wasmer", {
  nodes: [
    ["path", { d: "M3 9l4 1.5V21L3 19.5z" }, { r: "rise", a: 2 }],
    ["path", { d: "M10 6l4 1.5V18L10 16.5z" }, { r: "rise", a: 2, d: 0.08 }],
    ["path", { d: "M17 3l4 1.5V15L17 13.5z" }, { r: "rise", a: 2, d: 0.16 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18 4.5L20 5.25L20 13.5L18 12.75Z" }, { r: "rise", a: 2, d: 0.16 }],
    ["path", { d: "M11 7.5L13 8.25L13 16.5L11 15.75Z" }, { r: "rise", a: 2, d: 0.08 }],
    ["path", { d: "M4 10.5L6 11.25L6 19.5L4 18.75Z" }, { r: "rise", a: 2 }],
    ["path", { d: "M3 9l4 1.5V21L3 19.5z", fill: "none" }, { r: "rise", a: 2 }],
    ["path", { d: "M10 6l4 1.5V18L10 16.5z", fill: "none" }, { r: "rise", a: 2, d: 0.08 }],
    ["path", { d: "M17 3l4 1.5V15L17 13.5z", fill: "none" }, { r: "rise", a: 2, d: 0.16 }],
  ],
});
