import { icon } from "../icon.js";

export const Amphora = icon("Amphora", "amphora", {
  svg: { r: "sway", a: 5, o: [12, 22] },
  nodes: [
    ["path", { d: "M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8" }],
    ["path", { d: "M10 5H8a2 2 0 0 0 0 4h.68" }, { r: "draw", d: 0.2, o: [12, 7] }],
    ["path", { d: "M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8" }],
    ["path", { d: "M14 5h2a2 2 0 0 1 0 4h-.68" }, { r: "draw", d: 0.3, o: [12, 7] }],
    ["path", { d: "M18 22H6" }],
    ["path", { d: "M9 2h6" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11 3L13 3L13 8.25L13.25 8.75L13.88 9.38L14.88 9.88L16.13 11.13L16.75 12.38L16.75 12.75L17 13.38L16.88 15.25L16.5 16.63L16 17.5L16 17.75L15 19.13L13.88 20.25L12.75 21L11.25 21L10.13 20.25L9 19.13L8 17.75L8 17.5L7.5 16.63L7.13 15.25L7.13 14.5L7 14.38L7 13.38L7.63 11.5L8.5 10.38L9.5 9.63L10.13 9.38L10.75 8.75L11 8.25Z",
      },
    ],
    ["path", { d: "M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8", fill: "none" }],
    ["path", { d: "M9.38 20.89L10.21 21.53" }, undefined, "cut"],
    ["path", { d: "M10 5H8a2 2 0 0 0 0 4h.68", fill: "none" }, { r: "draw", d: 0.2, o: [12, 7] }],
    ["path", { d: "M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8", fill: "none" }],
    ["path", { d: "M14.63 20.89L13.79 21.53" }, undefined, "cut"],
    ["path", { d: "M14 5h2a2 2 0 0 1 0 4h-.68", fill: "none" }, { r: "draw", d: 0.3, o: [12, 7] }],
    ["path", { d: "M18 22H6", fill: "none" }],
    ["path", { d: "M9 2h6", fill: "none" }],
  ],
});
