import { icon } from "../icon.js";

// Adapted from Tabler Icons "caret-left-right" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CaretLeftRight = icon("CaretLeftRight", "caret-left-right", {
  nodes: [
    ["path", { d: "M14 18l6 -6l-6 -6v12" }, { r: "slide", x: 1, a: 1.5, o: [17, 12] }],
    ["path", { d: "M10 18l-6 -6l6 -6v12" }, { r: "slide", x: -1, a: 1.5, o: [7, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 8.38L9 15.63L5.38 12Z" }, { r: "slide", x: -1, a: 1.5, o: [7, 12] }],
    ["path", { d: "M15 8.38L18.63 12L15 15.63Z" }, { r: "slide", x: 1, a: 1.5, o: [17, 12] }],
    ["path", { d: "M14 18l6 -6l-6 -6v12", fill: "none" }, { r: "slide", x: 1, a: 1.5, o: [17, 12] }],
    ["path", { d: "M10 18l-6 -6l6 -6v12", fill: "none" }, { r: "slide", x: -1, a: 1.5, o: [7, 12] }],
  ],
});
