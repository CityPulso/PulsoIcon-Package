import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-led" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitLed = icon("CircuitLed", "circuit-led", {
  nodes: [
    ["path", { d: "M2 16h6" }],
    ["path", { d: "M16 16h6" }],
    ["path", { d: "M8 11l8 5l-8 5l0 -10" }],
    ["path", { d: "M16 11v10" }],
    ["path", { d: "M9 7l4 -4" }, { r: "slide", x: 1, y: -1, a: 1.2 }],
    ["path", { d: "M10 3h3v3" }, { r: "slide", x: 1, y: -1, a: 1.2 }],
    ["path", { d: "M16 7l4 -4" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 1.2 }],
    ["path", { d: "M17 3h3v3" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 1.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 12.75L10 13.5L11 14L12 14.75L14.13 16L12 17.25L11 18L10 18.5L9 19.25Z" }],
    ["path", { d: "M2 16h6" }, undefined, "line"],
    ["path", { d: "M16 16h6", fill: "none" }],
    ["path", { d: "M8 11l8 5l-8 5l0 -10", fill: "none" }],
    ["path", { d: "M16 11v10", fill: "none" }],
    ["path", { d: "M9 7l4 -4", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.2 }],
    ["path", { d: "M10 3h3v3", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.2 }],
    ["path", { d: "M16 7l4 -4", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 1.2 }],
    ["path", { d: "M17 3h3v3", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 1.2 }],
  ],
});
