import { icon } from "../icon.js";

// Drawn after Simple Icons "deepnote" (CC0-1.0). Deepnote is a trademark of its owner.
export const BrandDeepnote = icon("BrandDeepnote", "brand-deepnote", {
  nodes: [
    ["path", { d: "M3 21 9.5 3H13a8.5 8.5 0 0 1 4.5 15.7" }, { r: "draw", o: [12, 12] }],
    ["path", { d: "M3 21c4-4 9-6 15-2.3" }, { r: "sway", d: 0.1, a: 4, o: [10, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10.25 4L13.13 4L13.25 4.13L15.38 4.38L16.13 4.88L17.5 5.5L19.25 7.38L19.25 7.63L20.13 9.25L20.13 9.63L20.25 9.75L20.38 12.38L20.25 12.5L20.25 13L19.88 14.38L18.75 16.25L17.63 17.25L17.25 17.25L16.25 16.63L14.75 16.13L14.38 16.13L14 15.88L11 15.75L10.88 15.88L9.75 15.88L8.38 16.38L7.63 16.5L5.25 17.88L5.38 17.25L5.75 16.63L8.13 9.63L8.38 9.25L8.63 8.25L9 7.63L9.38 6.25L9.63 5.88Z",
      },
      { r: "draw", o: [12, 12] },
    ],
    ["path", { d: "M3 21 9.5 3H13a8.5 8.5 0 0 1 4.5 15.7", fill: "none" }, { r: "draw", o: [12, 12] }],
    ["path", { d: "M3 21c4-4 9-6 15-2.3", fill: "none" }, { r: "sway", d: 0.1, a: 4, o: [10, 20] }],
  ],
});
