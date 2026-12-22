import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-switch-dpst" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitSwitchDpst = icon("CircuitSwitchDpst", "circuit-switch-dpst", {
  nodes: [
    ["path", { d: "M2 9h5l8 -4" }],
    ["path", { d: "M17 9h5" }],
    ["path", { d: "M2 19h5l8 -4" }],
    ["path", { d: "M17 19h5" }],
    ["path", { d: "M11 7v10" }, { r: "flicker" }],
  ],
});
