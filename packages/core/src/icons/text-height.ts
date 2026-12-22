import { icon } from "../icon.js";

// Adapted from Tabler Icons "text-height" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TextHeight = icon("TextHeight", "text-height", {
  nodes: [
    ["path", { d: "M11 6v-2h10v2" }],
    ["path", { d: "M16 4v16" }],
    ["path", { d: "M14 20h4" }],
    ["path", { d: "M5 4v16" }],
    ["path", { d: "M3 6l2 -2l2 2" }, { r: "slide", y: -1, a: 1 }],
    ["path", { d: "M3 18l2 2l2 -2" }, { r: "slide", y: 1, a: 1 }],
  ],
});
