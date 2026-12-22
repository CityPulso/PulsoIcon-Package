import { icon } from "../icon.js";

export const Cylinder = icon("Cylinder", "cylinder", {
  nodes: [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }, { r: "float", a: 1.5, o: [12, 5] }],
    ["path", { d: "M3 5v14a9 3 0 0 0 18 0V5" }, { r: "press", d: 0.1, a: 0.04, o: [12, 22] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.38 3L14.5 3.13L14.63 3.25L15.5 3.25L16.13 3.5L17.75 3.75L19.63 4.63L19.88 5L19.63 5.38L18.13 6.13L17.25 6.25L16.63 6.5L16.13 6.5L15.5 6.75L14.63 6.75L14.5 6.88L12.75 6.88L12.63 7L9.5 6.88L9.38 6.75L8.5 6.75L7.88 6.5L6.25 6.25L4.38 5.38L4.13 5L4.38 4.63L6.25 3.75L6.75 3.75L8.5 3.25L11.25 3.13Z",
      },
      { r: "float", a: 1.5, o: [12, 5] },
    ],
    [
      "path",
      {
        d: "M4 7.5L5.25 8.13L7.38 8.5L8 8.75L10.75 8.88L10.88 9L13.13 9L13.25 8.88L16 8.75L16.63 8.5L18.75 8.13L20 7.5L20 18.75L19.75 19.25L17.75 20.25L17.25 20.25L15.5 20.75L12.75 20.88L12.63 21L8.5 20.75L7.88 20.5L6.25 20.25L4.38 19.38L4 18.75Z",
      },
      { r: "press", d: 0.1, a: 0.04, o: [12, 22] },
    ],
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", fill: "none" }, { r: "float", a: 1.5, o: [12, 5] }],
    ["path", { d: "M20.43 5.96L20.31 6.15L18.36 7.12L15.44 7.77L12 8L8.56 7.77L5.64 7.12L3.69 6.15L3.57 5.96" }, { r: "float", a: 1.5, o: [12, 5] }, "cut"],
    ["path", { d: "M3 5v14a9 3 0 0 0 18 0V5", fill: "none" }, { r: "press", d: 0.1, a: 0.04, o: [12, 22] }],
  ],
});
