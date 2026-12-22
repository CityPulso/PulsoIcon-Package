import { icon } from "../icon.js";

export const BookBookmark = icon("BookBookmark", "book-bookmark", {
  nodes: [
    ["path", { d: "M10 2v7.751a.25.25 0 00.407.195l2.28-1.834a.5.5 0 01.627 0l2.28 1.834A.25.25 0 0016 9.751V2" }, { r: "drop", d: 0.1, a: 3, o: [13, 6.001] }],
    ["path", { d: "M4 19.5v-15A2.5 2.5 0 016.5 2H19a1 1 0 011 1v18a1 1 0 01-1 1H6.5a1 1 0 010-5H20" }, { r: "press", a: 0.05, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.25 3L9 3L9 10.13L9.88 11L10.63 11L10.88 10.88L13 9.13L15.13 10.88L15.38 11L16.13 11L16.38 10.88L17 10.13L17 3L19 3L19 16L6 16L5.88 16.13L5.38 16.13L5 16.38L5 4.25L5.25 3.63L5.63 3.25Z",
      },
      { r: "press", a: 0.05, o: [12, 12] },
    ],
    ["path", { d: "M11 3L15 3L15 8.13L13.38 7L12.63 7L11 8.13Z" }, { r: "drop", d: 0.1, a: 3, o: [13, 6.001] }],
    ["path", { d: "M6.5 18L19 18L19 21L6.5 21L5.5 20.63L5 19.5L5.38 18.5Z" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M10 2v7.751a.25.25 0 00.407.195l2.28-1.834a.5.5 0 01.627 0l2.28 1.834A.25.25 0 0016 9.751V2" }, { r: "drop", d: 0.1, a: 3, o: [13, 6.001] }, "cut"],
    ["path", { d: "M4 19.5v-15A2.5 2.5 0 016.5 2H19a1 1 0 011 1v18a1 1 0 01-1 1H6.5a1 1 0 010-5H20", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M4.6 17.93L4.73 17.73L5.54 17.19L6.5 17L19.5 17" }, { r: "press", a: 0.05, o: [12, 12] }, "cut"],
  ],
});
