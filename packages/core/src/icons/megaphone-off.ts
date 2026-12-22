import { icon } from "../icon.js";

export const MegaphoneOff = icon("MegaphoneOff", "megaphone-off", {
  nodes: [
    ["path", { d: "M11.636 6A13 13 0 0 0 19.4 3.2 1 1 0 0 1 21 4v11.344" }, { r: "ring", a: 8, o: [6, 10] }],
    ["path", { d: "M14.378 14.357A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1" }, { r: "ring", a: 8, o: [6, 10] }],
    ["path", { d: "m2 2 20 20" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" }, { r: "ring", a: 8, o: [6, 10] }],
    ["path", { d: "M8 8v6" }, { r: "ring", a: 8, o: [6, 10] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.88 7L5.63 7L7 8.38L7 13L4.88 13L4.5 12.88L4.13 12.5L4 12.13L4 7.88L4.13 7.5L4.5 7.13Z" }, { r: "ring", a: 8, o: [6, 10] }],
    ["path", { d: "M9 10.38L11.63 13L9 13Z" }, { r: "draw", d: 0.15, o: [12, 12] }],
    [
      "path",
      { d: "M7.13 15L9 15L9.13 15.88L9.63 17.5L11 19.88L11 20.13L10.63 20.75L10.13 21L9.38 20.75L8.5 19.63L7.88 18.38L7.38 16.88L7.25 15.88L7.13 15.75Z" },
      { r: "ring", a: 8, o: [6, 10] },
    ],
    ["path", { d: "M11.636 6A13 13 0 0 0 19.4 3.2 1 1 0 0 1 21 4v11.344", fill: "none" }, { r: "ring", a: 8, o: [6, 10] }],
    ["path", { d: "M14.378 14.357A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1", fill: "none" }, { r: "ring", a: 8, o: [6, 10] }],
    ["path", { d: "M10.25 14L6 14" }, { r: "ring", a: 8, o: [6, 10] }, "cut"],
    ["path", { d: "m2 2 20 20", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14", fill: "none" }, { r: "ring", a: 8, o: [6, 10] }],
    ["path", { d: "M8 8v6", fill: "none" }, { r: "ring", a: 8, o: [6, 10] }],
    ["path", { d: "M8 8.75L8 14" }, { r: "ring", a: 8, o: [6, 10] }, "cut"],
  ],
});
