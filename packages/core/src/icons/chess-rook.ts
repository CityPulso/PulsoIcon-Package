import { icon } from "../icon.js";

export const ChessRook = icon("ChessRook", "chess-rook", {
  svg: { r: "stamp", a: 0.3, o: [12, 22] },
  nodes: [
    ["path", { d: "M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" }],
    ["path", { d: "M10 2v2" }],
    ["path", { d: "M14 2v2" }],
    ["path", { d: "m17 18-1-9" }],
    ["path", { d: "M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2" }],
    ["path", { d: "M6 4h12" }],
    ["path", { d: "m7 18 1-9" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 5L17 5L17 7.13L16.88 7.5L16.5 7.88L16.13 8L7.88 8L7.5 7.88L7.13 7.5L7 7.13Z" }],
    [
      "path",
      {
        d: "M8.88 10L15.13 10L15.13 10.88L15.25 11L15.25 12L15.38 12.13L15.38 13.13L15.5 13.25L15.5 14.25L15.63 14.38L15.63 15.38L15.75 15.5L15.88 17L8.13 17L8.25 15.5L8.38 15.38L8.38 14.38L8.5 14.25L8.5 13.25L8.63 13.13L8.63 12.13L8.75 12L8.75 11L8.88 10.88Z",
      },
    ],
    ["path", { d: "M6.88 19L17.13 19L17.5 19.13L17.88 19.5L18 19.88L18 21L6 21L6 19.88L6.13 19.5L6.5 19.13Z" }],
    ["path", { d: "M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z", fill: "none" }],
    ["path", { d: "M7.25 18L16.75 18" }, undefined, "cut"],
    ["path", { d: "M10 2v2", fill: "none" }],
    ["path", { d: "M14 2v2", fill: "none" }],
    ["path", { d: "m17 18-1-9", fill: "none" }],
    ["path", { d: "M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2", fill: "none" }],
    ["path", { d: "M8.25 9L15.75 9" }, undefined, "cut"],
    ["path", { d: "M6 4h12", fill: "none" }],
    ["path", { d: "m7 18 1-9", fill: "none" }],
  ],
});
