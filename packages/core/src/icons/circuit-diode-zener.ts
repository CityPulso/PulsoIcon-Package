import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-diode-zener" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitDiodeZener = icon("CircuitDiodeZener", "circuit-diode-zener", {
  nodes: [
    ["path", { d: "M22 12h-6" }],
    ["path", { d: "M2 12h6" }],
    ["path", { d: "M8 7l8 5l-8 5l0 -10" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M14 7h2v10h2" }, { r: "flicker", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 8.75L10 9.5L11 10L12 10.75L14.13 12L12 13.25L11 14L10 14.5L9 15.25Z" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M22 12h-6", fill: "none" }],
    ["path", { d: "M2 12h6" }, undefined, "line"],
    ["path", { d: "M8 7l8 5l-8 5l0 -10", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M14 7h2v10h2", fill: "none" }, { r: "flicker", d: 0.2 }],
  ],
});
