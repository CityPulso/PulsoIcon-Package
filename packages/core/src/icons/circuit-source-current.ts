import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-source-current" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitSourceCurrent = icon("CircuitSourceCurrent", "circuit-source-current", {
  nodes: [
    ["path", { d: "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" }, { r: "pulse", o: [12, 12] }],
    ["path", { d: "M5 12h-3" }],
    ["path", { d: "M19 12h3" }],
    ["path", { d: "M8 12h8" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M13 9l3 3l-3 3" }, { r: "slide", x: 1, a: 1.5 }],
  ],
});
