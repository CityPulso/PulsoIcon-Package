import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-triac" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitTriac = icon("CircuitTriac", "circuit-triac", {
  nodes: [
    ["path", { d: "M2 10h6" }],
    ["path", { d: "M16 10h6" }],
    ["path", { d: "M8 3v14" }],
    ["path", { d: "M16 3v14l3 3v2" }],
    ["path", { d: "M8 3l8 3.5l-8 3.5" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M16 10l-8 3.5l8 3.5" }, { r: "slide", d: 0.1, x: -1, a: 1 }],
  ],
});
