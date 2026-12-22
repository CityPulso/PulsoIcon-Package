import { icon } from "../icon.js";

// Adapted from Tabler Icons "logic-xnor" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LogicXnor = icon("LogicXnor", "logic-xnor", {
  nodes: [
    ["path", { d: "M22 12h-2" }, { r: "draw", d: 0.4 }],
    ["path", { d: "M2 9h4" }, { r: "draw" }],
    ["path", { d: "M2 15h4" }, { r: "draw" }],
    ["path", { d: "M5 19c1.778 -4.667 1.778 -9.333 0 -14" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M8 5c10.667 2.1 10.667 12.6 0 14c1.806 -4.667 1.806 -9.333 0 -14" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M16 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", d: 0.3, o: [18, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9.63 6.63L10.25 6.75L11.38 7.25L11.75 7.63L13 8.38L13.5 8.88L14.5 10.25L14.63 11.13L15 12.25L14.63 13.38L14.63 13.88L13.38 15.75L12 16.5L11.25 17.13L10.88 17.13L9.75 17.5L9.63 17.5L9.63 17.13L9.88 16.63L9.88 16.13L10.13 15.38L10.13 14.63L10.25 14.5L10.38 10.88L10.25 10.75L10.13 8.63L10 8.5L10 8Z",
      },
      { r: "press", d: 0.15, a: 0.08, o: [12, 12] },
    ],
    ["path", { d: "M22 12h-2", fill: "none" }, { r: "draw", d: 0.4 }],
    ["path", { d: "M2 9h4", fill: "none" }, { r: "draw" }],
    ["path", { d: "M2 15h4", fill: "none" }, { r: "draw" }],
    ["path", { d: "M5 19c1.778 -4.667 1.778 -9.333 0 -14", fill: "none" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M8 5c10.667 2.1 10.667 12.6 0 14c1.806 -4.667 1.806 -9.333 0 -14", fill: "none" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M16 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", d: 0.3, o: [18, 12] }],
  ],
});
