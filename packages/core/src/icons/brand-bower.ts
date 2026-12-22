import { icon } from "../icon.js";

// Drawn after Simple Icons "bower" (CC0-1.0). Bower is a trademark of its owner.
export const BrandBower = icon("BrandBower", "brand-bower", {
  nodes: [
    ["path", { d: "M16.5 8.4A8 8 0 1 0 16.5 17.6" }, { r: "float", a: 1, o: [10, 13] }],
    ["path", { d: "M16.5 8.4L21 11l-4 1.5 4 2-4.5 3.1" }, { r: "tilt", a: 8, o: [16.5, 13] }],
    ["circle", { cx: "12", cy: "10", r: "1" }, { r: "blink", d: 0.2, o: [12, 10] }],
    ["path", { d: "M14 5c.5-2 2.5-3 5-3-.5 2.5-2 3.5-5 3z" }, { r: "sway", a: 10, o: [14, 5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.88 6.38L12.13 6.38L15.88 9.25L18.5 10.75L18.25 11L17.63 11.13L16.5 11.63L16 12.25L16 12.75L16.5 13.38L19 14.63L17.88 15.5L17.5 15.63L17.13 16L15.88 16.75L12.13 19.63L7.88 19.63L7.63 19.5L4.38 17.13L3.38 13.88L3.13 13.5L3.13 13.13L3 13L3.13 12.88L3.13 12.5L3.38 12.13L4.38 8.88Z",
      },
      { r: "float", a: 1, o: [10, 13] },
    ],
    ["path", { d: "M16.5 8.4A8 8 0 1 0 16.5 17.6", fill: "none" }, { r: "float", a: 1, o: [10, 13] }],
    ["path", { d: "M14.31 6.76L13.31 6.02" }, { r: "float", a: 1, o: [10, 13] }, "cut"],
    ["path", { d: "M16.5 8.4L21 11l-4 1.5 4 2-4.5 3.1", fill: "none" }, { r: "tilt", a: 8, o: [16.5, 13] }],
    ["path", { d: "M18.33 12L17 12.5L18.33 13.17" }, { r: "tilt", a: 8, o: [16.5, 13] }, "cut"],
    ["circle", { cx: "12", cy: "10", r: "1" }, { r: "blink", d: 0.2, o: [12, 10] }, "cut"],
    ["path", { d: "M14 5c.5-2 2.5-3 5-3-.5 2.5-2 3.5-5 3z", fill: "none" }, { r: "sway", a: 10, o: [14, 5] }],
  ],
});
