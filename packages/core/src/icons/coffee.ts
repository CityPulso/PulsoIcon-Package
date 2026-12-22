import { icon } from "../icon.js";

export const Coffee = icon("Coffee", "coffee", {
  nodes: [
    ["path", { d: "M10 2v2" }, { r: "float", d: 0.12, a: 2, o: [10, 3] }],
    ["path", { d: "M14 2v2" }, { r: "float", d: 0.19, a: 2, o: [14, 3] }],
    ["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M6 2v2" }, { r: "float", d: 0.05, a: 2, o: [6, 3] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M4 9L16 9L16 17.25L15.88 17.38L15.75 18.25L15.25 19L14.25 19.75L13.38 19.88L13.25 20L6.75 20L6.63 19.88L5.75 19.75L5 19.25L4.25 18.25L4.13 17.38L4 17.25Z" },
      { r: "press", a: 0.04, o: [12, 21] },
    ],
    [
      "path",
      { d: "M18 9L18.13 9.13L19.13 9.25L20.13 9.88L20.75 10.88L20.88 11.88L21 12L20.88 12.13L20.75 13.13L20.13 14.13L19.13 14.75L18.13 14.88L18 15Z" },
      { r: "press", a: 0.04, o: [12, 21] },
    ],
    ["path", { d: "M10 2v2", fill: "none" }, { r: "float", d: 0.12, a: 2, o: [10, 3] }],
    ["path", { d: "M14 2v2", fill: "none" }, { r: "float", d: 0.19, a: 2, o: [14, 3] }],
    ["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M16.92 8.62L17 9L17 16" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M6 2v2", fill: "none" }, { r: "float", d: 0.05, a: 2, o: [6, 3] }],
  ],
});
