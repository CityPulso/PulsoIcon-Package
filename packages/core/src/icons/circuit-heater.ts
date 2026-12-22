import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-heater" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitHeater = icon("CircuitHeater", "circuit-heater", {
  nodes: [
    ["path", { d: "M2 12h2" }],
    ["path", { d: "M20 12h2" }],
    ["path", { d: "M4 9a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1l0 -6" }],
    ["path", { d: "M8 8v8" }, { r: "flicker" }],
    ["path", { d: "M12 8v8" }, { r: "flicker", d: 0.1 }],
    ["path", { d: "M16 8v8" }, { r: "flicker", d: 0.2 }],
  ],
});
