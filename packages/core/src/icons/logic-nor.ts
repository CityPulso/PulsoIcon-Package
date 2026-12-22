import { icon } from "../icon.js";

// Adapted from Tabler Icons "logic-nor" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LogicNor = icon("LogicNor", "logic-nor", {
  nodes: [
    ["path", { d: "M22 12h-4" }, { r: "draw", d: 0.4 }],
    ["path", { d: "M2 9h5" }, { r: "draw" }],
    ["path", { d: "M2 15h5" }, { r: "draw" }],
    ["path", { d: "M6 5c10.667 2.1 10.667 12.6 0 14c1.806 -4.667 1.806 -9.333 0 -14" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M14 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", d: 0.3, o: [16, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.63 6.63L8.25 6.75L9.38 7.25L9.75 7.63L11 8.38L11.5 8.88L12.5 10.25L12.63 11.13L13 12.25L12.63 13.38L12.63 13.88L11.38 15.75L10 16.5L9.25 17.13L8.88 17.13L7.75 17.5L7.63 17.5L7.63 17.13L7.88 16.63L7.88 16.13L8.13 15.38L8.13 14.63L8.25 14.5L8.38 10.88L8.25 10.75L8.13 8.63L8 8.5L8 8Z",
      },
      { r: "press", d: 0.15, a: 0.08, o: [12, 12] },
    ],
    ["path", { d: "M22 12h-4", fill: "none" }, { r: "draw", d: 0.4 }],
    ["path", { d: "M2 9h5", fill: "none" }, { r: "draw" }],
    ["path", { d: "M2 15h5", fill: "none" }, { r: "draw" }],
    ["path", { d: "M6 5c10.667 2.1 10.667 12.6 0 14c1.806 -4.667 1.806 -9.333 0 -14", fill: "none" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M14 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", d: 0.3, o: [16, 12] }],
  ],
});
