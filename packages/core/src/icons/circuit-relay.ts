import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-relay" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitRelay = icon("CircuitRelay", "circuit-relay", {
  nodes: [
    ["path", { d: "M7 15a1 1 0 0 1 1 -1h8a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-8a1 1 0 0 1 -1 -1l0 -4" }, { r: "pulse", a: 0.06, o: [12, 17] }],
    ["path", { d: "M2 17h5" }],
    ["path", { d: "M17 17h5" }],
    ["path", { d: "M2 7h5l8 -4" }],
    ["path", { d: "M17 7h5" }],
    ["path", { d: "M12 14v-4" }, { r: "flicker", d: 0.1 }],
  ],
});
