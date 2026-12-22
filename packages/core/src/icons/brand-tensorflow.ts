import { icon } from "../icon.js";

// Drawn after Simple Icons "tensorflow" (CC0-1.0). TensorFlow is a trademark of its owner.

export const BrandTensorflow = icon("BrandTensorflow", "brand-tensorflow", {
  nodes: [
    ["path", { d: "M11 2 3 6.5v4l4.5-2.5V20l3.5 2z" }, { r: "rise", o: [7, 12] }],
    ["path", { d: "M13 2l8 4.5v4l-4.5-2.5v2.5l3 1.5v3.5l-3-1.5V20L13 22z" }, { r: "rise", d: 0.1, o: [17, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.88 3.75L10 3.75L10 20.25L8.5 19.38L8.5 7.75L8.38 7.5L7.75 7L7.13 7L5.75 7.88L4 8.75L4 7.13L4.13 7L4.75 6.75L6.5 5.63L7.88 5Z" }, { r: "rise", o: [7, 12] }],
    [
      "path",
      {
        d: "M14 3.75L20 7.13L20 8.75L18.25 7.88L16.88 7L16 7.13L15.5 7.75L15.5 10.75L16 11.38L18.5 12.63L18.5 13.88L16.88 13L16.25 13L15.63 13.5L15.5 13.75L15.5 19.38L14.13 20.25L14 20.25Z",
      },
      { r: "rise", d: 0.1, o: [17, 12] },
    ],
    ["path", { d: "M11 2 3 6.5v4l4.5-2.5V20l3.5 2z", fill: "none" }, { r: "rise", o: [7, 12] }],
    ["path", { d: "M11 20.75L11 3.25" }, { r: "rise", o: [7, 12] }, "cut"],
    ["path", { d: "M13 2l8 4.5v4l-4.5-2.5v2.5l3 1.5v3.5l-3-1.5V20L13 22z", fill: "none" }, { r: "rise", d: 0.1, o: [17, 12] }],
    ["path", { d: "M13 20.75L13 3.25" }, { r: "rise", d: 0.1, o: [17, 12] }, "cut"],
  ],
});
