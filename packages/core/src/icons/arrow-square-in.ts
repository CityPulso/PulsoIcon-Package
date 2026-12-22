import { icon } from "../icon.js";

// Drawn after Phosphor Icons "arrow-square-in" (MIT, Copyright (c) 2023 Phosphor Icons).
export const ArrowSquareIn = icon("ArrowSquareIn", "arrow-square-in", {
  nodes: [
    ["path", { d: "M13 21h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M3 21l9-9" }, { r: "slide", d: 0.05, x: 1, y: -1, a: 2, o: [7.5, 16.5] }],
    ["path", { d: "M7 12h5v5" }, { r: "slide", d: 0.05, x: 1, y: -1, a: 2, o: [7.5, 16.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M4.88 4L19.13 4L19.5 4.13L19.88 4.5L20 4.88L20 19.13L19.88 19.5L19.5 19.88L19.13 20L15.13 20L15.13 11L14.75 9.88L14.13 9.25L13 8.88L4 8.88L4 4.88L4.13 4.5L4.5 4.13Z" },
      { r: "press", a: 0.04, o: [12, 12] },
    ],
    ["path", { d: "M13 21h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M3 21l9-9", fill: "none" }, { r: "slide", d: 0.05, x: 1, y: -1, a: 2, o: [7.5, 16.5] }],
    ["path", { d: "M7 12h5v5", fill: "none" }, { r: "slide", d: 0.05, x: 1, y: -1, a: 2, o: [7.5, 16.5] }],
  ],
});
