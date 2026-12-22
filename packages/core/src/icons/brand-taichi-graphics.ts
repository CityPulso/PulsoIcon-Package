import { icon } from "../icon.js";

// Drawn after Simple Icons "taichigraphics" (CC0-1.0). Taichi Graphics is a trademark of its owner.
export const BrandTaichiGraphics = icon("BrandTaichiGraphics", "brand-taichi-graphics", {
  nodes: [
    ["circle", { cx: "14", cy: "7.5", r: "5" }, { r: "float", a: 1 }],
    ["polygon", { points: "7.5 12.5 10.96 14.5 10.96 18.5 7.5 20.5 4.04 18.5 4.04 14.5" }, { r: "float", d: 0.12, a: 1 }],
    ["circle", { cx: "17.5", cy: "18", r: "2" }, { r: "float", d: 0.24, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M14 3.5L14.13 3.63L15.63 3.88L16.75 4.63L17.63 5.88L17.88 7.38L18 7.5L17.88 7.63L17.63 9.13L16.88 10.25L15.63 11.13L14.13 11.38L14 11.5L13.88 11.38L12.38 11.13L11.25 10.38L10.38 9.13L10.13 7.63L10 7.5L10.13 7.38L10.38 5.88L11.13 4.75L12.38 3.88L13.88 3.63Z",
      },
      { r: "float", a: 1 },
    ],
    ["path", { d: "M7.38 13.75L8.13 14L10 15.13L10 17.88L7.5 19.38L5 17.88L5 15.13Z" }, { r: "float", d: 0.12, a: 1 }],
    ["circle", { cx: "14", cy: "7.5", r: "5", fill: "none" }, { r: "float", a: 1 }],
    ["polygon", { points: "7.5 12.5 10.96 14.5 10.96 18.5 7.5 20.5 4.04 18.5 4.04 14.5", fill: "none" }, { r: "float", d: 0.12, a: 1 }],
    ["circle", { cx: "17.5", cy: "18", r: "2", fill: "none" }, { r: "float", d: 0.24, a: 1 }],
  ],
});
