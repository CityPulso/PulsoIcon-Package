import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-crystal" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitCrystal = icon("CircuitCrystal", "circuit-crystal", {
  nodes: [
    ["path", { d: "M2 12h4" }],
    ["path", { d: "M18 12h4" }],
    ["path", { d: "M6 7v10" }],
    ["path", { d: "M18 7v10" }],
    ["path", { d: "M10 7a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -10" }, { r: "jelly", a: 0.1, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M11 7L13 7L13 17L11 17Z" }, { r: "jelly", a: 0.1, o: [12, 12] }],
    ["path", { d: "M2 12h4", fill: "none" }],
    ["path", { d: "M18 12h4", fill: "none" }],
    ["path", { d: "M6 7v10", fill: "none" }],
    ["path", { d: "M18 7v10", fill: "none" }],
    ["path", { d: "M10 7a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -10", fill: "none" }, { r: "jelly", a: 0.1, o: [12, 12] }],
  ],
});
