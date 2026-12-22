import { icon } from "../icon.js";

export const Box3dThreePoints = icon("Box3dThreePoints", "box-3d-three-points", {
  nodes: [
    [
      "path",
      { d: "M13.732 5 18.928 8M18.928 8 18.928 14M17.196 17 12 20M12 20 6.804 17M5.072 14 5.072 8M5.072 8 10.268 5M5.072 8 12 12M18.928 8 12 12M12 20 12 12" },
      { r: "jelly", a: 0.06, o: [12, 20] },
    ],
    ["circle", { cx: "12", cy: "4", r: "1.5" }, { r: "pop", d: 0, o: [12, 4] }],
    ["circle", { cx: "5.072", cy: "16", r: "1.5" }, { r: "pop", d: 0.1, o: [5.072, 16] }],
    ["circle", { cx: "18.928", cy: "16", r: "1.5" }, { r: "pop", d: 0.2, o: [18.928, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10.38 6.13L10.75 6.13L11.5 6.5L12.5 6.5L13.25 6.13L13.63 6.13L16.88 8L12 10.88L7.13 8Z" }, { r: "jelly", a: 0.06, o: [12, 20] }],
    ["path", { d: "M6.13 9.75L7 10.38L11 12.63L11 18.25L7.63 16.38L7.63 15.75L7.38 14.88L6.5 13.88L6.13 13.75Z" }, { r: "jelly", a: 0.06, o: [12, 20] }],
    ["path", { d: "M17.88 9.75L17.88 13.75L17.5 13.88L16.63 14.88L16.38 15.75L16.38 16.38L13 18.25L13 12.63L17 10.38Z" }, { r: "jelly", a: 0.06, o: [12, 20] }],
    [
      "path",
      { d: "M13.732 5 18.928 8M18.928 8 18.928 14M17.196 17 12 20M12 20 6.804 17M5.072 14 5.072 8M5.072 8 10.268 5M5.072 8 12 12M18.928 8 12 12M12 20 12 12", fill: "none" },
      { r: "jelly", a: 0.06, o: [12, 20] },
    ],
    ["path", { d: "M6.15 8.63L12 12" }, { r: "jelly", a: 0.06, o: [12, 20] }, "cut"],
    ["path", { d: "M17.85 8.63L12 12" }, { r: "jelly", a: 0.06, o: [12, 20] }, "cut"],
    ["path", { d: "M12 18.75L12 12" }, { r: "jelly", a: 0.06, o: [12, 20] }, "cut"],
    ["circle", { cx: "12", cy: "4", r: "1.5", fill: "none" }, { r: "pop", d: 0, o: [12, 4] }],
    ["circle", { cx: "5.072", cy: "16", r: "1.5", fill: "none" }, { r: "pop", d: 0.1, o: [5.072, 16] }],
    ["circle", { cx: "18.928", cy: "16", r: "1.5", fill: "none" }, { r: "pop", d: 0.2, o: [18.928, 16] }],
  ],
});
