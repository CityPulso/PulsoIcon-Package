import { icon } from "../icon.js";

// Drawn after Phosphor Icons "pipe-wrench" (MIT, Copyright (c) 2023 Phosphor Icons).

export const PipeWrench = icon("PipeWrench", "pipe-wrench", {
  nodes: [
    [
      "path",
      {
        d: "M14.97 7.7 L11.79 4.51 L13.56 2.75 A1 1 0 0 1 14.97 2.75 L19.57 7.34 A1 1 0 0 1 19.57 8.76 L8.26 20.07 A2 2 0 0 1 5.43 17.24 L11.09 11.59 L7.9 8.4 L9.67 6.64 L12.85 9.82Z",
      },
      { r: "turn", a: -18, o: [12, 7] },
    ],
    ["path", { d: "M9.67 13 L8.26 11.59 L6.49 13.35 L7.9 14.77" }, { r: "turn", a: -18, o: [12, 7] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M14.25 3.5L18.88 8L7.38 19.5L6.63 19.63L6.13 19.38L5.88 18.88L6 18.13L12.13 11.88L12 11.13L9.38 8.38L9.75 8.13L12.38 10.75L13.13 10.88L16 8L15.88 7.25L13.25 4.5Z" },
      { r: "turn", a: -18, o: [12, 7] },
    ],
    [
      "path",
      {
        d: "M14.97 7.7 L11.79 4.51 L13.56 2.75 A1 1 0 0 1 14.97 2.75 L19.57 7.34 A1 1 0 0 1 19.57 8.76 L8.26 20.07 A2 2 0 0 1 5.43 17.24 L11.09 11.59 L7.9 8.4 L9.67 6.64 L12.85 9.82Z",
        fill: "none",
      },
      { r: "turn", a: -18, o: [12, 7] },
    ],
    ["path", { d: "M8.44 14.24L9.32 13.36" }, { r: "turn", a: -18, o: [12, 7] }, "cut"],
    ["path", { d: "M9.85 12.83L11.09 11.59" }, { r: "turn", a: -18, o: [12, 7] }, "cut"],
    ["path", { d: "M9.67 13 L8.26 11.59 L6.49 13.35 L7.9 14.77", fill: "none" }, { r: "turn", a: -18, o: [12, 7] }],
  ],
});
