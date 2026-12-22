import { icon } from "../icon.js";

// Adapted from Tabler Icons "logic-nand" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LogicNand = icon("LogicNand", "logic-nand", {
  nodes: [
    ["path", { d: "M22 12h-3" }, { r: "draw", d: 0.4 }],
    ["path", { d: "M2 9h3" }, { r: "draw" }],
    ["path", { d: "M2 15h3" }, { r: "draw" }],
    ["path", { d: "M7 5c6 0 8 3.5 8 7s-2 7 -8 7h-2v-14h2" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M15 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", d: 0.3, o: [17, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6 6L8.88 6.13L10.63 6.63L11.63 7.13L12.38 7.75L13.13 8.63L13.5 9.38L13.88 10.63L13.88 11.25L14 11.38L14 12.63L13.88 12.75L13.88 13.38L13.5 14.63L13.13 15.38L12.38 16.25L11.63 16.88L10.63 17.38L8.88 17.88L6 18Z",
      },
      { r: "press", d: 0.15, a: 0.08, o: [12, 12] },
    ],
    ["path", { d: "M22 12h-3", fill: "none" }, { r: "draw", d: 0.4 }],
    ["path", { d: "M2 9h3" }, { r: "draw" }, "line"],
    ["path", { d: "M2 15h3" }, { r: "draw" }, "line"],
    ["path", { d: "M7 5c6 0 8 3.5 8 7s-2 7 -8 7h-2v-14h2", fill: "none" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M15 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", d: 0.3, o: [17, 12] }],
  ],
});
