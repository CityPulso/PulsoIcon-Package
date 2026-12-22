import { icon } from "../icon.js";

export const GlobeCode = icon("GlobeCode", "globe-code", {
  nodes: [
    ["path", { d: "M15.5 10 13 7.5 15.5 5" }, { r: "slide", d: 0.1, x: -1, a: 1, o: [14.25, 7.5] }],
    ["path", { d: "M15.861 14A14.5 14.5 0 0112 22a14.48 14.48 0 010-20 10 10 0 109.888 11.5" }, { r: "spin", a: 30, o: [12, 12] }],
    ["path", { d: "M19.5 5 22 7.5 19.5 10" }, { r: "slide", d: 0.1, x: 1, a: 1, o: [20.75, 7.5] }],
    ["path", { d: "M2 12h8.5" }, { r: "spin", a: 30, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M9.13 3.88L9.25 4L8 6.38L7.75 7.5L7.38 8.38L7.25 9.63L7.13 9.75L7.13 10.88L7 11L3.5 11L3.75 8.75L3.88 8.63L3.88 8.25L4.25 7.75L7.13 4.5Z" },
      { r: "spin", a: 30, o: [12, 12] },
    ],
    [
      "path",
      { d: "M3.13 13L7 13L7.13 13.13L7.25 15.13L7.75 16.5L7.75 16.88L8 17.63L9.38 20.38L9.63 20.63L9.25 20.5L8.88 20.13L7.88 19.63L7.5 19.25L5.25 17.88L3.5 14.13Z" },
      { r: "spin", a: 30, o: [12, 12] },
    ],
    ["path", { d: "M15.5 10 13 7.5 15.5 5", fill: "none" }, { r: "slide", d: 0.1, x: -1, a: 1, o: [14.25, 7.5] }],
    ["path", { d: "M15.861 14A14.5 14.5 0 0112 22a14.48 14.48 0 010-20 10 10 0 109.888 11.5", fill: "none" }, { r: "spin", a: 30, o: [12, 12] }],
    ["path", { d: "M19.5 5 22 7.5 19.5 10", fill: "none" }, { r: "slide", d: 0.1, x: 1, a: 1, o: [20.75, 7.5] }],
    ["path", { d: "M2 12h8.5" }, { r: "spin", a: 30, o: [12, 12] }, "line"],
  ],
});
