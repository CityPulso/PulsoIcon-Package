import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-opamp" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitOpamp = icon("CircuitOpamp", "circuit-opamp", {
  nodes: [
    ["path", { d: "M6 4l13 8l-13 8l0 -16" }, { r: "pulse", a: 0.06, o: [11, 12] }],
    ["path", { d: "M2 8h4" }],
    ["path", { d: "M2 16h4" }],
    ["path", { d: "M19 12h3" }, { r: "flicker", d: 0.2 }],
  ],
});
