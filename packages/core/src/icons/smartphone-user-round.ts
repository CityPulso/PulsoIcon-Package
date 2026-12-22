import { icon } from "../icon.js";

export const SmartphoneUserRound = icon("SmartphoneUserRound", "smartphone-user-round", {
  nodes: [
    ["path", { d: "M10 22H6a2 2 0 01-2-2V4a2 2 0 012-2h10a2 2 0 012 2v4" }, { r: "press", a: 0.04, o: [11, 12] }],
    ["path", { d: "M11 18h.01" }, { r: "press", a: 0.04, o: [11, 12] }],
    ["path", { d: "M22 22a4 4 0 00-8 0" }, { r: "rise", d: 0.1, a: 1, o: [18, 20] }],
    ["circle", { cx: "18", cy: "15", r: "3" }, { r: "float", d: 0.05, a: 1.5, o: [18, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.88 3L16.13 3L16.5 3.13L16.88 3.5L17 3.88L17 8.25L17.63 8.88L13 8.88L12.88 9L12.38 9L11.88 9.25L11.25 9.88L11 10.38L11 10.88L10.88 11L10.88 17L10.5 17.13L10 17.75L10.13 18.5L10.5 18.88L10.88 19L10.88 21.63L10.25 21L5.88 21L5.5 20.88L5.13 20.5L5 20.13L5 3.88L5.13 3.5L5.5 3.13Z",
      },
      { r: "press", a: 0.04, o: [11, 12] },
    ],
    ["path", { d: "M10 22H6a2 2 0 01-2-2V4a2 2 0 012-2h10a2 2 0 012 2v4", fill: "none" }, { r: "press", a: 0.04, o: [11, 12] }],
    ["path", { d: "M11 18h.01" }, { r: "press", a: 0.04, o: [11, 12] }, "cut"],
    ["path", { d: "M22 22a4 4 0 00-8 0" }, { r: "rise", d: 0.1, a: 1, o: [18, 20] }],
    ["circle", { cx: "18", cy: "15", r: "3" }, { r: "float", d: 0.05, a: 1.5, o: [18, 15] }],
    ["circle", { cx: "18", cy: "15", r: "5" }, { r: "float", d: 0.05, a: 1.5, o: [18, 15] }, "cut"],
  ],
});
