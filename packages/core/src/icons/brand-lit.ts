import { icon } from "../icon.js";

// Drawn after Simple Icons "lit" (CC0-1.0). Lit is a trademark of its owner.

export const BrandLit = icon("BrandLit", "brand-lit", {
  nodes: [
    ["polygon", { points: "6 3 11 8 11 14 6 9" }, { r: "rise", a: 2 }],
    ["polygon", { points: "13 8 18 13 18 19 13 14" }, { r: "rise", d: 0.1, a: 2 }],
    ["polygon", { points: "6 12 11 17 11 21 6 16" }, { r: "rise", d: 0.2, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 5.38L10 8.38L10 11.63L7 8.63Z" }, { r: "rise", a: 2 }],
    ["path", { d: "M14 10.38L17 13.38L17 16.63L14 13.63Z" }, { r: "rise", d: 0.1, a: 2 }],
    ["path", { d: "M7 14.38L10 17.38L10 18.63L7 15.63Z" }, { r: "rise", d: 0.2, a: 2 }],
    ["polygon", { points: "6 3 11 8 11 14 6 9", fill: "none" }, { r: "rise", a: 2 }],
    ["path", { d: "M11 8.75L11 12" }, { r: "rise", a: 2 }, "cut"],
    ["polygon", { points: "13 8 18 13 18 19 13 14", fill: "none" }, { r: "rise", d: 0.1, a: 2 }],
    ["path", { d: "M13 13.25L13 10" }, { r: "rise", d: 0.1, a: 2 }, "cut"],
    ["polygon", { points: "6 12 11 17 11 21 6 16", fill: "none" }, { r: "rise", d: 0.2, a: 2 }],
  ],
});
