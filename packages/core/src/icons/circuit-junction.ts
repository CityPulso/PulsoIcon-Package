import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-junction" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitJunction = icon("CircuitJunction", "circuit-junction", {
  nodes: [
    ["path", { d: "M2 12h20" }],
    ["path", { d: "M12 2v20" }],
    ["path", { d: "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", o: [12, 12] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M2 12h20", fill: "none" }],
    ["path", { d: "M12 2v20", fill: "none" }],
    ["path", { d: "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", o: [12, 12] }],
  ],
});
