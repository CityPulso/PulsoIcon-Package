import { icon } from "../icon.js";

// Adapted from Tabler Icons "table-exclamation" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TableExclamation = icon("TableExclamation", "table-exclamation", {
  nodes: [
    ["path", { d: "M15.126 21h-10.126c-1.105 0 -2 -.895 -2 -2v-14c0 -1.105 .895 -2 2 -2h14c1.105 0 2 .895 2 2v7.535" }],
    ["path", { d: "M3 10h18" }],
    ["path", { d: "M10 3v18" }],
    ["path", { d: "M19 16v3" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.3, o: [19, 22] }],
  ],
});
