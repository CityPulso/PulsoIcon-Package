import { icon } from "../icon.js";

export const Slice = icon("Slice", "slice", {
  nodes: [["path", { d: "M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14" }, { r: "tilt", a: 10, o: [3, 19] }]],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M19.88 4L20 4.13L20.38 4.13L20.88 4.63L20.88 5L21 5.13L20.88 5.25L20.88 5.63L20.5 6.13L11.13 15.5L10.88 15.5L9.38 14L18.88 4.5L19.38 4.13L19.75 4.13Z" },
      { r: "tilt", a: 10, o: [3, 19] },
    ],
    ["path", { d: "M8 15.38L10 17.38L10 19L4.38 19Z" }, { r: "tilt", a: 10, o: [3, 19] }],
    ["path", { d: "M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14", fill: "none" }, { r: "tilt", a: 10, o: [3, 19] }],
    ["path", { d: "M10.8 16.57L10.29 16.29L8.35 14.35" }, { r: "tilt", a: 10, o: [3, 19] }, "cut"],
  ],
});
