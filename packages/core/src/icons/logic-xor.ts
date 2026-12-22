import { icon } from "../icon.js";

// Adapted from Tabler Icons "logic-xor" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LogicXor = icon("LogicXor", "logic-xor", {
  nodes: [
    ["path", { d: "M22 12h-4" }, { r: "draw", d: 0.4 }],
    ["path", { d: "M2 9h6" }, { r: "draw" }],
    ["path", { d: "M2 15h6" }, { r: "draw" }],
    ["path", { d: "M7 19c1.778 -4.667 1.778 -9.333 0 -14" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M10 5c10.667 2.1 10.667 12.6 0 14c1.806 -4.667 1.806 -9.333 0 -14" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.63 6.63L12.25 6.75L13.38 7.25L13.75 7.63L15 8.38L15.5 8.88L16.5 10.25L16.63 11.13L17 12.25L16.63 13.38L16.63 13.88L15.38 15.75L14 16.5L13.25 17.13L12.88 17.13L11.75 17.5L11.63 17.5L11.63 17.13L11.88 16.63L11.88 16.13L12.13 15.38L12.13 14.63L12.25 14.5L12.38 10.88L12.25 10.75L12.13 8.63L12 8.5L12 8Z",
      },
      { r: "press", d: 0.15, a: 0.08, o: [12, 12] },
    ],
    ["path", { d: "M22 12h-4", fill: "none" }, { r: "draw", d: 0.4 }],
    ["path", { d: "M2 9h6", fill: "none" }, { r: "draw" }],
    ["path", { d: "M2 15h6", fill: "none" }, { r: "draw" }],
    ["path", { d: "M7 19c1.778 -4.667 1.778 -9.333 0 -14", fill: "none" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M10 5c10.667 2.1 10.667 12.6 0 14c1.806 -4.667 1.806 -9.333 0 -14", fill: "none" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
  ],
});
