import { icon } from "../icon.js";

export const Caravan = icon("Caravan", "caravan", {
  nodes: [
    ["path", { d: "M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2" }, { r: "slide", x: 1, a: 1.5, o: [12, 12] }],
    ["path", { d: "M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2" }, { r: "slide", x: 1, a: 1.5, o: [12, 12] }],
    ["path", { d: "M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9" }, { r: "slide", x: 1, a: 1.5, o: [12, 12] }],
    ["circle", { cx: "8", cy: "19", r: "2" }, { r: "roll", x: 1, a: 1.5, o: [8, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.75 6L14.25 6L14.38 6.13L15.25 6.25L16.25 7L16.75 7.75L16.88 8.63L17 8.75L17 18L15 18L15 9.5L14.63 8.75L14.25 8.38L13.5 8L10.5 8L9.75 8.38L9.38 8.75L9 9.5L9 16.13L8.63 16.13L8.5 16L7 16.13L6.13 16.63L5.63 17.13L5.13 18L3.88 18L3.5 17.88L3.13 17.5L3 17.13L3 14L5.5 14L6.25 13.63L6.63 13.25L7 12.5L7 9.5L6.63 8.75L6.25 8.38L5.5 8L3.25 8L3.25 7.75L4 6.75L4.75 6.25L5.63 6.13Z",
      },
      { r: "slide", x: 1, a: 1.5, o: [12, 12] },
    ],
    ["path", { d: "M11 10L13 10L13 18L11 18Z" }, { r: "slide", x: 1, a: 1.5, o: [12, 12] }],
    ["path", { d: "M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2", fill: "none" }, { r: "slide", x: 1, a: 1.5, o: [12, 12] }],
    ["path", { d: "M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2", fill: "none" }, { r: "slide", x: 1, a: 1.5, o: [12, 12] }],
    ["path", { d: "M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9", fill: "none" }, { r: "slide", x: 1, a: 1.5, o: [12, 12] }],
    ["path", { d: "M10 17.5L10 10L10.08 9.62L10.29 9.29L10.8 9.02L13.2 9.02L13.71 9.29L13.92 9.62L14 10L14 18.5" }, { r: "slide", x: 1, a: 1.5, o: [12, 12] }, "cut"],
    ["circle", { cx: "8", cy: "19", r: "2", fill: "none" }, { r: "roll", x: 1, a: 1.5, o: [8, 19] }],
  ],
});
