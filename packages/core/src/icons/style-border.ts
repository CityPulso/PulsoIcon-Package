import { icon } from "../icon.js";

// Adapted from Iconoir "style-border" (MIT, Copyright (c) 2021 Luca Burgio).
export const StyleBorder = icon("StyleBorder", "style-border", {
  nodes: [
    [
      "path",
      { d: "M16 2H8C4.68629 2 2 4.68629 2 8V16C2 19.3137 4.68629 22 8 22H16C19.3137 22 22 19.3137 22 16V8C22 4.68629 19.3137 2 16 2Z", strokeDasharray: "2 2" },
      { r: "draw", d: 0.1 },
    ],
    [
      "path",
      { d: "M16 5H8C6.34315 5 5 6.34315 5 8V16C5 17.6569 6.34315 19 8 19H16C17.6569 19 19 17.6569 19 16V8C19 6.34315 17.6569 5 16 5Z" },
      { r: "pulse", a: 0.1, o: [12, 12] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.63 3L16.38 3L16.5 3.13L17.88 3.38L18.88 3.88L20.13 5.13L20.63 6.13L20.88 7.5L21 7.63L21 16.38L20.88 16.5L20.63 17.88L20.13 18.88L18.88 20.13L17.88 20.63L16.5 20.88L16.38 21L7.63 21L7.5 20.88L6.13 20.63L5.13 20.13L3.88 18.88L3.38 17.88L3.13 16.5L3 16.38L3 7.63L3.13 7.5L3.13 7L3.38 6.13L3.88 5.13L4.5 4.38L5.13 3.88L6.13 3.38L7.5 3.13Z",
      },
      { r: "draw", d: 0.1 },
    ],
    ["path", { d: "M7.63 6L16.38 6L17.5 6.63L18 7.63L18 16.38L17.38 17.5L16.38 18L7.63 18L6.5 17.38L6 16.38L6 7.63L6.5 6.63Z" }, { r: "pulse", a: 0.1, o: [12, 12] }],
    [
      "path",
      { d: "M16 2H8C4.68629 2 2 4.68629 2 8V16C2 19.3137 4.68629 22 8 22H16C19.3137 22 22 19.3137 22 16V8C22 4.68629 19.3137 2 16 2Z", strokeDasharray: "2 2", fill: "none" },
      { r: "draw", d: 0.1 },
    ],
    [
      "path",
      { d: "M16 5H8C6.34315 5 5 6.34315 5 8V16C5 17.6569 6.34315 19 8 19H16C17.6569 19 19 17.6569 19 16V8C19 6.34315 17.6569 5 16 5Z" },
      { r: "pulse", a: 0.1, o: [12, 12] },
      "cut",
    ],
  ],
});
