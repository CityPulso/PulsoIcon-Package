import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-kotlin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandKotlin = icon("BrandKotlin", "brand-kotlin", {
  nodes: [
    ["path", { d: "M20 20h-16v-16h16" }, { r: "draw" }],
    ["path", { d: "M4 20l16 -16" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M4 12l8 -8" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M12 12l8 8" }, { r: "draw", d: 0.3 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 5L9.63 5L5 9.63Z" }, { r: "draw" }],
    ["path", { d: "M12.38 5L17.63 5L5 17.63L5 12.38Z" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M12 13.38L17.63 19L6.38 19Z" }, { r: "draw" }],
    ["path", { d: "M20 20h-16v-16h16", fill: "none" }, { r: "draw" }],
    ["path", { d: "M4 20l16 -16", fill: "none" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M5.05 18.95L11.91 12.09" }, { r: "draw", d: 0.15 }, "cut"],
    ["path", { d: "M4 12l8 -8", fill: "none" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M4.52 11.48L11.48 4.52" }, { r: "draw", d: 0.25 }, "cut"],
    ["path", { d: "M12 12l8 8", fill: "none" }, { r: "draw", d: 0.3 }],
  ],
});
