import { icon } from "../icon.js";

// Drawn after Simple Icons "trillertv" (CC0-1.0). TrillerTV is a trademark of its owner.
export const BrandTrillertv = icon("BrandTrillertv", "brand-trillertv", {
  nodes: [
    ["path", { d: "M6 4.5v15L20 12z" }, { r: "press", a: 0.06, o: [12, 12] }],
    ["path", { d: "M10 3 6 21" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M14.5 6.5 12 17.5" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 6.25L8.13 6.75L7.75 8.13L7.63 9.25L7.38 9.75L7 12Z" }, { r: "press", a: 0.06, o: [12, 12] }],
    [
      "path",
      { d: "M10 7.75L12.13 9L12.88 9.25L12.63 9.88L12.63 10.38L12.38 11L12.38 11.5L12.13 12L12.13 12.5L12 12.63L11.88 13.63L11.38 15.5L7.88 17.38Z" },
      { r: "draw", d: 0.05 },
    ],
    ["path", { d: "M14.63 10.38L14.88 10.38L17.88 12L13.88 14.13L13.88 13.63L14.13 13L14.13 12.5L14.38 12Z" }, { r: "press", a: 0.06, o: [12, 12] }],
    ["path", { d: "M6 4.5v15L20 12z", fill: "none" }, { r: "press", a: 0.06, o: [12, 12] }],
    ["path", { d: "M13.88 8.72L13.44 8.48" }, { r: "press", a: 0.06, o: [12, 12] }, "cut"],
    ["path", { d: "M10 3 6 21" }, { r: "draw", d: 0.05 }, "line"],
    ["path", { d: "M14.5 6.5 12 17.5", fill: "none" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M13.9 9.13L12.43 15.59" }, { r: "draw", d: 0.15 }, "cut"],
  ],
});
