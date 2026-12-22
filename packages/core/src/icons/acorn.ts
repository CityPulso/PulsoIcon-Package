import { icon } from "../icon.js";

export const Acorn = icon("Acorn", "acorn", {
  nodes: [
    ["path", { d: "M4 10a8 5 0 0 1 16 0Z" }, { r: "drop", a: 3, o: [12, 12] }],
    ["path", { d: "M12 5c0-1.5.5-2.5 1.5-3" }, { r: "drop", a: 3, o: [12, 12] }],
    ["path", { d: "M6 10c0 5 3 9 6 11 3-2 6-6 6-11" }, { r: "drop", a: 3, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M11.75 6L14.88 6.38L16.13 7L16.75 7.13L17.5 7.63L18.5 8.63L18.63 9L5.38 9L5.5 8.63L6.5 7.63L7.25 7.13L7.88 7L9.13 6.38L11.63 6.13Z" },
      { r: "drop", a: 3, o: [12, 12] },
    ],
    [
      "path",
      { d: "M7.13 11L16.88 11L16.88 11.75L16.75 11.88L16.5 13.38L15.63 15.5L14.13 17.75L12 19.75L9.88 17.75L8.38 15.5L7.5 13.38L7.38 12.38L7.13 11.75Z" },
      { r: "drop", a: 3, o: [12, 12] },
    ],
    ["path", { d: "M4 10a8 5 0 0 1 16 0Z", fill: "none" }, { r: "drop", a: 3, o: [12, 12] }],
    ["path", { d: "M18 10L6 10" }, { r: "drop", a: 3, o: [12, 12] }, "cut"],
    ["path", { d: "M12 5c0-1.5.5-2.5 1.5-3", fill: "none" }, { r: "drop", a: 3, o: [12, 12] }],
    ["path", { d: "M6 10c0 5 3 9 6 11 3-2 6-6 6-11", fill: "none" }, { r: "drop", a: 3, o: [12, 12] }],
  ],
});
