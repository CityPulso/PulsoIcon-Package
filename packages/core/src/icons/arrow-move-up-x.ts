import { icon } from "../icon.js";

// Adapted from Tabler Icons "arrow-move-up-x" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ArrowMoveUpX = icon("ArrowMoveUpX", "arrow-move-up-x", {
  nodes: [
    ["path", { d: "M12 21v-10" }, { r: "slide", y: -1, a: 1.5 }],
    ["path", { d: "M9 14l3 -3l3 3" }, { r: "slide", y: -1, a: 1.5 }],
    ["path", { d: "M10 7l4 -4" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M10 3l4 4" }, { r: "draw", d: 0.25 }],
  ],
});
