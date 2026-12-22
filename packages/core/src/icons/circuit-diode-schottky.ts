import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-diode-schottky" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitDiodeSchottky = icon("CircuitDiodeSchottky", "circuit-diode-schottky", {
  nodes: [
    ["path", { d: "M2 12h6" }],
    ["path", { d: "M16 12h6" }],
    ["path", { d: "M8 7l8 5l-8 5l0 -10" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M19 7v-2h-3v14h-3v-2" }, { r: "flicker", d: 0.2 }],
  ],
});
