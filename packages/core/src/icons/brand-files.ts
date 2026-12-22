import { icon } from "../icon.js";

// Drawn after Simple Icons "files" (CC0-1.0). Files is a trademark of its owner.
export const BrandFiles = icon("BrandFiles", "brand-files", {
  nodes: [
    ["path", { d: "M10.5 4H19a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7.5" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M3 10.5 10.5 4c0 4-3 6.5-7.5 6.5" }, { r: "lift", a: -10, x: -0.3, y: -0.3, o: [6.75, 7.25] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.38 5L19.13 5L19.5 5.13L19.88 5.5L20 5.88L20 18.13L19.88 18.5L19.5 18.88L19.13 19L4.88 19L4.5 18.88L4.13 18.5L4 18.13L4 11.5L6.25 11.13L8.88 9.75L10.25 8.38L10.38 7.88L10.88 7.25L11.38 5.75Z",
      },
      { r: "press", a: 0.04, o: [12, 12] },
    ],
    ["path", { d: "M10.5 4H19a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7.5", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M3 10.5 10.5 4c0 4-3 6.5-7.5 6.5", fill: "none" }, { r: "lift", a: -10, x: -0.3, y: -0.3, o: [6.75, 7.25] }],
    ["path", { d: "M10.43 4.71L10.36 5.43L9.96 6.7L9.64 7.26" }, { r: "lift", a: -10, x: -0.3, y: -0.3, o: [6.75, 7.25] }, "cut"],
    ["path", { d: "M6.92 9.68L6.07 10.05L4.61 10.38L3.69 10.45" }, { r: "lift", a: -10, x: -0.3, y: -0.3, o: [6.75, 7.25] }, "cut"],
  ],
});
