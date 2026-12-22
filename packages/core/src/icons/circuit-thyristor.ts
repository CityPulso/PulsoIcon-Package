import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-thyristor" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitThyristor = icon("CircuitThyristor", "circuit-thyristor", {
  nodes: [
    ["path", { d: "M2 10h6" }],
    ["path", { d: "M16 10h6" }],
    ["path", { d: "M8 5l8 5l-8 5l0 -10" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M16 5v10l4 4v3" }, { r: "flicker", d: 0.2 }],
  ],
});
