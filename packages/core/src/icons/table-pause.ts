import { icon } from "../icon.js";

// Adapted from Tabler Icons "table-pause" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TablePause = icon("TablePause", "table-pause", {
  nodes: [
    ["path", { d: "M13 21h-8c-1.105 0 -2 -.895 -2 -2v-14c0 -1.105 .895 -2 2 -2h14c1.105 0 2 .895 2 2v8" }],
    ["path", { d: "M3 10h18" }],
    ["path", { d: "M10 3v18" }],
    ["path", { d: "M17 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
});
