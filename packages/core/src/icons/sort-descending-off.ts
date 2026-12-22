import { icon } from "../icon.js";

// Adapted from Tabler Icons "sort-descending-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SortDescendingOff = icon("SortDescendingOff", "sort-descending-off", {
  nodes: [
    ["path", { d: "M4 6l9 0" }, { r: "growX", o: [4, 6] }],
    ["path", { d: "M4 12l7 0" }, { r: "growX", d: 0.08, o: [4, 12] }],
    ["path", { d: "M4 18l7 0" }, { r: "growX", d: 0.16, o: [4, 18] }],
    ["path", { d: "M15 15l3 3l3 -3" }, { r: "slide", y: 1, a: 1.5 }],
    ["path", { d: "M18 6l0 12" }, { r: "slide", y: 1, a: 1.5 }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
});
