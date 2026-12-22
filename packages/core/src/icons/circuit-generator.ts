import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-generator" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitGenerator = icon("CircuitGenerator", "circuit-generator", {
  nodes: [
    ["path", { d: "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" }, { r: "pulse", o: [12, 12] }],
    ["path", { d: "M5 12h-3" }],
    ["path", { d: "M19 12h3" }],
    ["path", { d: "M14 9h-2a2 2 0 0 0 -2 2v2a2 2 0 0 0 2 2h2v-3h-1" }, { r: "draw", d: 0.1 }],
  ],
});
