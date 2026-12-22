import { icon } from "../icon.js";

export const Carton = icon("Carton", "carton", {
  nodes: [
    [
      "path",
      { d: "M13 22V10a2 2 0 01.539-1.367L16 6H8L5.539 8.633A2 2 0 005 10v10a2 2 0 002 2h10a2 2 0 002-2V10a2 2 0 00-.539-1.367L16 6V3a1 1 0 00-1-1H9a1 1 0 00-1 1v3" },
      { r: "jelly", a: 0.06, o: [12, 12] },
    ],
    ["path", { d: "M5 10h8" }, { r: "growX", d: 0.1, o: [5, 10] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 3L15 3L15 5L9 5Z" }, { r: "jelly", a: 0.06, o: [12, 12] }],
    ["path", { d: "M8.5 7L13.63 7L13.63 7.13L12.38 8.38L12.13 9L6.63 9Z" }, { r: "jelly", a: 0.06, o: [12, 12] }],
    ["path", { d: "M16 7.5L17.38 8.88L17.88 9.5L18 9.88L18 20.13L17.88 20.5L17.5 20.88L17.13 21L14 21L14 9.88L14.13 9.5L14.63 8.88Z" }, { r: "jelly", a: 0.06, o: [12, 12] }],
    ["path", { d: "M6 11L12 11L12 21L6.88 21L6.5 20.88L6.13 20.5L6 20.13Z" }, { r: "jelly", a: 0.06, o: [12, 12] }],
    [
      "path",
      { d: "M13 22V10a2 2 0 01.539-1.367L16 6H8L5.539 8.633A2 2 0 005 10v10a2 2 0 002 2h10a2 2 0 002-2V10a2 2 0 00-.539-1.367L16 6V3a1 1 0 00-1-1H9a1 1 0 00-1 1v3", fill: "none" },
      { r: "jelly", a: 0.06, o: [12, 12] },
    ],
    ["path", { d: "M13 21.5L13.04 9.63L13.22 9.09L13.42 8.78L15.51 6.53" }, { r: "jelly", a: 0.06, o: [12, 12] }, "cut"],
    ["path", { d: "M15.5 6L8.5 6" }, { r: "jelly", a: 0.06, o: [12, 12] }, "cut"],
    ["path", { d: "M5 10h8" }, { r: "growX", d: 0.1, o: [5, 10] }, "cut"],
  ],
});
