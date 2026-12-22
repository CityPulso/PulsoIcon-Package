import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-breaker" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitBreaker = icon("CircuitBreaker", "circuit-breaker", {
  nodes: [
    ["path", { d: "M2 12h5l8 -6" }],
    ["path", { d: "M17 12h5" }],
    ["path", { d: "M15 10l4 4" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 10l-4 4" }, { r: "draw", d: 0.25 }],
  ],
});
