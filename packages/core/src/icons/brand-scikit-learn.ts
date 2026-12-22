import { icon } from "../icon.js";

// Drawn after Simple Icons "scikitlearn" (CC0-1.0). scikit-learn is a trademark of its owner.
export const BrandScikitLearn = icon("BrandScikitLearn", "brand-scikit-learn", {
  nodes: [
    ["circle", { cx: "6", cy: "15", r: "3" }, { r: "bounce", y: -1, a: 1.5, o: [6, 15] }],
    ["ellipse", { cx: "15", cy: "11", rx: "6.5", ry: "6" }, { r: "bounce", d: 0.12, y: -1, a: 1.5, o: [15, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M15 6L15.13 6.13L15.75 6.13L16.5 6.38L17.13 6.38L18.75 7.38L20 9L20.25 9.75L20.38 10.88L20.5 11L20.38 11.13L20.38 11.63L20 13L18.75 14.63L17.13 15.63L16.5 15.63L16.38 15.75L15.13 15.88L15 16L14.88 15.88L14.25 15.88L13.5 15.63L12.88 15.63L11.25 14.63L10 13L9.75 12.25L9.63 11.13L9.5 11L9.63 10.88L9.63 10.38L10 9L11.25 7.38L12.88 6.38L13.5 6.38L13.63 6.25L14.88 6.13Z",
      },
      { r: "bounce", d: 0.12, y: -1, a: 1.5, o: [15, 11] },
    ],
    ["path", { d: "M6 13L7.13 13.38L7.63 13.88L8 15L7.63 16.13L7.13 16.63L6 17L4.88 16.63L4.38 16.13L4 15L4.38 13.88L4.88 13.38Z" }, { r: "bounce", y: -1, a: 1.5, o: [6, 15] }],
    ["circle", { cx: "6", cy: "15", r: "3", fill: "none" }, { r: "bounce", y: -1, a: 1.5, o: [6, 15] }],
    ["path", { d: "M7.73 12.62L8.12 12.88L8.77 13.85L8.95 14.77" }, { r: "bounce", y: -1, a: 1.5, o: [6, 15] }, "cut"],
    ["ellipse", { cx: "15", cy: "11", rx: "6.5", ry: "6", fill: "none" }, { r: "bounce", d: 0.12, y: -1, a: 1.5, o: [15, 11] }],
    ["path", { d: "M9.98 14.66L8.99 13.3L8.75 12.15" }, { r: "bounce", d: 0.12, y: -1, a: 1.5, o: [15, 11] }, "cut"],
  ],
});
