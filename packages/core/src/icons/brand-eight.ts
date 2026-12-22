import { icon } from "../icon.js";

// Drawn after Simple Icons "eight" (CC0-1.0). Eight is a trademark of its owner.
export const BrandEight = icon("BrandEight", "brand-eight", {
  nodes: [
    ["circle", { cx: "7", cy: "12", r: "4.5" }, { r: "roll", a: 1, o: [7, 12] }],
    ["rect", { x: "13", y: "7.75", width: "4.25", height: "4.25" }, { r: "flip", o: [15.1, 9.9] }],
    ["rect", { x: "17.25", y: "12", width: "4.25", height: "4.25" }, { r: "flip", d: 0.1, o: [19.4, 14.1] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7 8.5L7.13 8.63L8.25 8.75L9.13 9.25L9.75 9.88L10.13 10.5L10.38 11.88L10.5 12L10.38 12.13L10.25 13.25L9.75 14.13L9.13 14.75L8.5 15.13L7.13 15.38L7 15.5L6.88 15.38L5.75 15.25L4.88 14.75L4.25 14.13L3.88 13.5L3.63 12.13L3.5 12L3.63 11.88L3.75 10.75L4.25 9.88L4.88 9.25L5.5 8.88L6.88 8.63Z",
      },
      { r: "roll", a: 1, o: [7, 12] },
    ],
    ["path", { d: "M14 8.75L16.25 8.75L16.25 11L14 11Z" }, { r: "flip", o: [15.1, 9.9] }],
    ["path", { d: "M18.25 13L20.5 13L20.5 15.25L18.25 15.25Z" }, { r: "flip", d: 0.1, o: [19.4, 14.1] }],
    ["circle", { cx: "7", cy: "12", r: "4.5", fill: "none" }, { r: "roll", a: 1, o: [7, 12] }],
    ["path", { d: "M11.33 11.14L11.46 11.78" }, { r: "roll", a: 1, o: [7, 12] }, "cut"],
    ["rect", { x: "13", y: "7.75", width: "4.25", height: "4.25", fill: "none" }, { r: "flip", o: [15.1, 9.9] }],
    ["path", { d: "M13 11.5L13 10.25" }, { r: "flip", o: [15.1, 9.9] }, "cut"],
    ["rect", { x: "17.25", y: "12", width: "4.25", height: "4.25", fill: "none" }, { r: "flip", d: 0.1, o: [19.4, 14.1] }],
  ],
});
