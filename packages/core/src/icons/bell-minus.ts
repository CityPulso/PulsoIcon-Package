import { icon } from "../icon.js";

export const BellMinus = icon("BellMinus", "bell-minus", {
  nodes: [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }, { r: "ring", o: [12, 3] }],
    ["path", { d: "M15 8h6" }, { r: "growX", d: 0.25, o: [18, 8] }],
    ["path", { d: "M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12" }, { r: "ring", o: [12, 3] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.5 3L13.5 3.25L14.63 3.75L15.13 4.25L16.13 4.75L16.13 4.88L14 4.88L13.88 5L13.38 5L12.88 5.25L12.25 5.88L11.88 7L11.88 9L12.25 10.13L12.88 10.75L14 11.13L18.25 11.13L17.63 11.75L17.75 12.63L18.75 14.5L20 16L4 16L5.38 14.5L6 13.5L6.25 12.63L6.5 12.25L6.75 11.38L6.75 10.75L6.88 10.63L6.88 9.75L7 9.63L7.13 7.13L7.25 7L7.25 6.5L7.75 5.38L9 4L10.13 3.38L11 3.25Z",
      },
      { r: "ring", o: [12, 3] },
    ],
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", fill: "none" }, { r: "ring", o: [12, 3] }],
    [
      "path",
      { d: "M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12", fill: "none" },
      { r: "ring", o: [12, 3] },
    ],
    ["path", { d: "M15 8h6", fill: "none" }, { r: "growX", d: 0.25, o: [18, 8] }],
  ],
});
