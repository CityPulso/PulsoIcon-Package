import { icon } from "../icon.js";

export const BookCopy = icon("BookCopy", "book-copy", {
  nodes: [
    ["path", { d: "M5 7a2 2 0 0 0-2 2v11" }, { r: "fade", d: 0.1, o: [9, 14.5] }],
    ["path", { d: "M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21" }, { r: "fade", d: 0.1, o: [9, 14.5] }],
    ["path", { d: "M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10" }, { r: "slide", x: 1, y: -1, a: 1.5, o: [15, 9.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10.88 3L20 3L20 12L10.5 12L10.38 12.13L10 12.13L10 3.88L10.13 3.5L10.5 3.13Z" }, { r: "slide", x: 1, y: -1, a: 1.5, o: [15, 9.5] }],
    ["path", { d: "M11 14L20 14L20 16L11 16L10.38 15.75L10 15L10.25 14.38Z" }, { r: "slide", x: 1, y: -1, a: 1.5, o: [15, 9.5] }],
    ["path", { d: "M5 7a2 2 0 0 0-2 2v11", fill: "none" }, { r: "fade", d: 0.1, o: [9, 14.5] }],
    ["path", { d: "M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21", fill: "none" }, { r: "fade", d: 0.1, o: [9, 14.5] }],
    ["path", { d: "M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5, o: [15, 9.5] }],
    ["path", { d: "M9.48 13.75L9.59 13.59L10.23 13.15L11 13L20.5 13" }, { r: "slide", x: 1, y: -1, a: 1.5, o: [15, 9.5] }, "cut"],
  ],
});
