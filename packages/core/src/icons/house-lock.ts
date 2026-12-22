import { icon } from "../icon.js";

// Adapted from Tabler Icons "home-lock" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HouseLock = icon("HouseLock", "house-lock", {
  nodes: [
    ["path", { d: "M5 12h-2l9 -9l8 8" }],
    ["path", { d: "M5 12v7a2 2 0 0 0 2 2h6" }],
    ["path", { d: "M9 21v-6a2 2 0 0 1 2 -2h2c.688 0 1.294 .347 1.654 .875" }],
    ["path", { d: "M17 19a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-2" }],
    ["path", { d: "M18 18v-1.5a1.5 1.5 0 1 1 3 0v1.5" }, { r: "lift", d: 0.1, x: 0, y: -0.5, a: 0 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M19.5 16L19.88 16.25L20 17L19 17L19 16.5Z" }, { r: "lift", d: 0.1, x: 0, y: -0.5, a: 0 }],
    ["path", { d: "M18 19L21 19L21 21L18 21Z" }],
    ["path", { d: "M5 12h-2l9 -9l8 8", fill: "none" }],
    ["path", { d: "M5 12v7a2 2 0 0 0 2 2h6", fill: "none" }],
    ["path", { d: "M9 21v-6a2 2 0 0 1 2 -2h2c.688 0 1.294 .347 1.654 .875", fill: "none" }],
    ["path", { d: "M17 19a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-2", fill: "none" }],
    ["path", { d: "M18.5 18L20.5 18" }, undefined, "cut"],
    ["path", { d: "M18 18v-1.5a1.5 1.5 0 1 1 3 0v1.5", fill: "none" }, { r: "lift", d: 0.1, x: 0, y: -0.5, a: 0 }],
  ],
});
