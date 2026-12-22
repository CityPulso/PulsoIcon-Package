import { icon } from "../icon.js";

// Adapted from Tabler Icons "transition-right" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TransitionRight = icon("TransitionRight", "transition-right", {
  nodes: [
    ["path", { d: "M18 3a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3" }],
    ["path", { d: "M3 18v-12a3 3 0 1 1 6 0v12a3 3 0 0 1 -6 0" }, { r: "press", a: 0.08, o: [6, 12] }],
    ["path", { d: "M9 12h8" }, { r: "slide", d: 0.1, x: 1, y: 0, a: 2 }],
    ["path", { d: "M14 15l3 -3l-3 -3" }, { r: "slide", d: 0.1, x: 1, y: 0, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 4L7.13 4.38L7.63 4.88L8 6L8 18L7.63 19.13L7.13 19.63L6 20L4.88 19.63L4.38 19.13L4 18L4 6L4.38 4.88L4.88 4.38Z" }, { r: "press", a: 0.08, o: [6, 12] }],
    ["path", { d: "M18 3a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3", fill: "none" }],
    ["path", { d: "M3 18v-12a3 3 0 1 1 6 0v12a3 3 0 0 1 -6 0", fill: "none" }, { r: "press", a: 0.08, o: [6, 12] }],
    ["path", { d: "M9 12h8" }, { r: "slide", d: 0.1, x: 1, y: 0, a: 2 }, "line"],
    ["path", { d: "M14 15l3 -3l-3 -3", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: 0, a: 2 }],
  ],
});
