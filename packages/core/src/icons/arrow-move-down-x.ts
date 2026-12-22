import { icon } from "../icon.js";

// Adapted from Tabler Icons "arrow-move-down-x" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ArrowMoveDownX = icon("ArrowMoveDownX", "arrow-move-down-x", {
  nodes: [
    ["path", { d: "M12 3v10" }, { r: "slide", y: 1, a: 1.5 }],
    ["path", { d: "M15 10l-3 3l-3 -3" }, { r: "slide", y: 1, a: 1.5 }],
    ["path", { d: "M10 17l4 4" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M14 17l-4 4" }, { r: "draw", d: 0.25 }],
  ],
});
