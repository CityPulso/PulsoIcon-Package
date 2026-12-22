import { icon } from "../icon.js";

// Adapted from Tabler Icons "arrow-move-right-x" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ArrowMoveRightX = icon("ArrowMoveRightX", "arrow-move-right-x", {
  nodes: [
    ["path", { d: "M3 12h10" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M10 9l3 3l-3 3" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M17 10l4 4" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M21 10l-4 4" }, { r: "draw", d: 0.25 }],
  ],
});
