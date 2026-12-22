import { icon } from "../icon.js";

// Adapted from Tabler Icons "arrow-move-left-x" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ArrowMoveLeftX = icon("ArrowMoveLeftX", "arrow-move-left-x", {
  nodes: [
    ["path", { d: "M21 12h-10" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M14 15l-3 -3l3 -3" }, { r: "slide", x: -1, a: 1.5 }],
    ["path", { d: "M7 10l-4 4" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M3 10l4 4" }, { r: "draw", d: 0.25 }],
  ],
});
