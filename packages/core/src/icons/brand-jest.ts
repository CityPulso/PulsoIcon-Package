import { icon } from "../icon.js";

// Drawn after Simple Icons "jest" (CC0-1.0). Jest is a trademark of its owner.
export const BrandJest = icon("BrandJest", "brand-jest", {
  nodes: [
    ["path", { d: "M8 3h8l-4 6.5z" }, { r: "drop", y: -1, a: 2 }],
    ["circle", { cx: "6.5", cy: "13", r: "2" }, { r: "bounce", d: 0.05, y: -1, a: 1 }],
    ["circle", { cx: "12", cy: "13", r: "2" }, { r: "bounce", d: 0.12, y: -1, a: 1 }],
    ["circle", { cx: "17.5", cy: "13", r: "2" }, { r: "bounce", d: 0.19, y: -1, a: 1 }],
    ["path", { d: "M5 14.5c-1 3.5 1.5 6.5 6 6.5 4.5 0 8-2.5 8-6.5" }, { r: "draw", d: 0.25 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.75 4L14.25 4L12 7.63Z" }, { r: "drop", y: -1, a: 2 }],
    [
      "path",
      {
        d: "M9.25 14.13L9.63 14.88L10.13 15.38L11 15.88L11.38 15.88L11.5 16L12.5 16L13.5 15.63L14.38 14.88L14.75 14.13L15.13 14.88L16 15.63L17 16L17.75 16L17.5 16.75L17 17.38L16.88 17.75L15 19.13L14.75 19.13L13.75 19.63L12.75 19.75L12.63 19.88L11.63 19.88L11.5 20L9.5 19.88L9 19.63L8.63 19.63L7.38 19L6.63 18.38L5.88 16.88L5.88 15.88L6 16L7 16L8 15.63L8.88 14.88Z",
      },
      { r: "draw", d: 0.25 },
    ],
    ["path", { d: "M8 3h8l-4 6.5z", fill: "none" }, { r: "drop", y: -1, a: 2 }],
    ["circle", { cx: "6.5", cy: "13", r: "2", fill: "none" }, { r: "bounce", d: 0.05, y: -1, a: 1 }],
    ["circle", { cx: "12", cy: "13", r: "2", fill: "none" }, { r: "bounce", d: 0.12, y: -1, a: 1 }],
    ["circle", { cx: "17.5", cy: "13", r: "2", fill: "none" }, { r: "bounce", d: 0.19, y: -1, a: 1 }],
    ["path", { d: "M5 14.5c-1 3.5 1.5 6.5 6 6.5 4.5 0 8-2.5 8-6.5", fill: "none" }, { r: "draw", d: 0.25 }],
  ],
});
