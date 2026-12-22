import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-ground-chassis" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitGroundChassis = icon("CircuitGroundChassis", "circuit-ground-chassis", {
  nodes: [
    ["path", { d: "M13 12v-8" }],
    ["path", { d: "M7 12h12" }],
    ["path", { d: "M7 12l-3 6" }, { r: "draw" }],
    ["path", { d: "M13 12l-3 6" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 12l-3 6" }, { r: "draw", d: 0.2 }],
  ],
});
