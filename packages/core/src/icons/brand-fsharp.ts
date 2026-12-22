import { icon } from "../icon.js";

// Drawn after Simple Icons "fsharp" (CC0-1.0). F# is a trademark of its owner.
export const BrandFsharp = icon("BrandFsharp", "brand-fsharp", {
  nodes: [
    ["path", { d: "M11 3 2 12l9 9" }, { r: "draw", o: [6.5, 12] }],
    ["path", { d: "M11 8.5 7.5 12l3.5 3.5z" }, { r: "pop", d: 0.15, o: [9.5, 12] }],
    ["path", { d: "M13 3l9 9-9 9v-5l4-4-4-4z" }, { r: "slide", d: 0.05, x: 1, a: 1, o: [17, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M14 5.38L20.63 12L14 18.63L14 16.38L18 12.25L17.88 11.5L14 7.63Z" }, { r: "slide", d: 0.05, x: 1, a: 1, o: [17, 12] }],
    ["path", { d: "M11 3 2 12l9 9", fill: "none" }, { r: "draw", o: [6.5, 12] }],
    ["path", { d: "M11 8.5 7.5 12l3.5 3.5z", fill: "none" }, { r: "pop", d: 0.15, o: [9.5, 12] }],
    ["path", { d: "M13 3l9 9-9 9v-5l4-4-4-4z", fill: "none" }, { r: "slide", d: 0.05, x: 1, a: 1, o: [17, 12] }],
  ],
});
