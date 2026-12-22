import { icon } from "../icon.js";

// Drawn after Simple Icons "checkmarx" (CC0-1.0). Checkmarx is a trademark of its owner.

export const BrandCheckmarx = icon("BrandCheckmarx", "brand-checkmarx", {
  nodes: [
    ["path", { d: "M20 10.5V7a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4v-2.5" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M8 12l3 3 5-6" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.75 4L16.25 4L16.38 4.13L17.25 4.25L18.25 5L18.75 5.75L18.88 6.63L19 6.75L19 10.75L19.5 11.38L19.88 11.5L19.88 13.5L19.5 13.63L19 14.25L19 17.25L18.88 17.38L18.75 18.25L18 19.25L17.25 19.75L16.38 19.88L16.25 20L6.75 20L6.63 19.88L5.75 19.75L4.75 19L4.25 18.25L4.13 17.38L4 17.25L4 6.75L4.13 6.63L4.25 5.75L4.75 5L5.75 4.25L6.63 4.13Z",
      },
      { r: "press", a: 0.05, o: [12, 12] },
    ],
    ["path", { d: "M20 10.5V7a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h9a4 4 0 0 0 4-4v-2.5", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M8 12l3 3 5-6" }, { r: "draw", d: 0.1 }, "cut"],
  ],
});
