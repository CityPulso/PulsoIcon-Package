import { icon } from "../icon.js";

export const CarConvertible = icon("CarConvertible", "car-convertible", {
  nodes: [
    ["path", { d: "M5 17H3v-3.2a1.5 1.5 0 0 1 1.2-1.5L10 11h8a3 3 0 0 1 3 3v3h-2" }, { r: "slide", x: 1, a: 1, o: [12, 14] }],
    ["path", { d: "M9 17h6" }, { r: "slide", x: 1, a: 1, o: [12, 14] }],
    ["path", { d: "m10 11 2.5-4" }, { r: "slide", x: 1, a: 1, o: [12, 14] }],
    ["path", { d: "M16 11V9" }, { r: "slide", x: 1, a: 1, o: [12, 14] }],
    ["circle", { cx: "7", cy: "17", r: "2" }, { r: "spin", a: 360, o: [7, 17] }],
    ["circle", { cx: "17", cy: "17", r: "2" }, { r: "spin", a: 360, o: [17, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10 12L18.38 12L19.38 12.5L19.75 13L19.75 13.25L20 13.63L20 16L19.75 15.88L19.38 15.13L18.88 14.63L18 14.13L17.63 14.13L17.5 14L16.5 14L15.5 14.38L14.63 15.13L14.13 16L9.88 16L9.38 15.13L8.5 14.38L7.5 14L6.5 14L6.38 14.13L6 14.13L5.13 14.63L4.63 15.13L4.25 15.88L4 16L4 13.63L4.25 13.38L5.5 13L7.75 12.63L8.88 12.25L9.38 12.25Z",
      },
      { r: "slide", x: 1, a: 1, o: [12, 14] },
    ],
    ["path", { d: "M5 17H3v-3.2a1.5 1.5 0 0 1 1.2-1.5L10 11h8a3 3 0 0 1 3 3v3h-2", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 14] }],
    ["path", { d: "M10.5 11L11 11" }, { r: "slide", x: 1, a: 1, o: [12, 14] }, "cut"],
    ["path", { d: "M9 17h6", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 14] }],
    ["path", { d: "m10 11 2.5-4", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 14] }],
    ["path", { d: "M16 11V9", fill: "none" }, { r: "slide", x: 1, a: 1, o: [12, 14] }],
    ["circle", { cx: "7", cy: "17", r: "2", fill: "none" }, { r: "spin", a: 360, o: [7, 17] }],
    ["circle", { cx: "17", cy: "17", r: "2", fill: "none" }, { r: "spin", a: 360, o: [17, 17] }],
  ],
});
