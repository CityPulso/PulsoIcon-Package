import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-oscilloscope" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitOscilloscope = icon("CircuitOscilloscope", "circuit-oscilloscope", {
  nodes: [
    ["path", { d: "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" }, { r: "pulse", o: [12, 12] }],
    ["path", { d: "M5 12h-3" }],
    ["path", { d: "M19 12h3" }],
    ["path", { d: "M9 13.5l3 -3v3l3 -3" }, { r: "draw", d: 0.1 }],
  ],
});
