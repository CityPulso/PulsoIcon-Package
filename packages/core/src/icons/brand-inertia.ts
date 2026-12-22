import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-inertia" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandInertia = icon("BrandInertia", "brand-inertia", {
  nodes: [
    ["path", { d: "M12.5 8l4 4l-4 4h4.5l4 -4l-4 -4l-4.5 0" }, { r: "slide", d: 0.1, x: 1, y: 0, a: 2 }],
    ["path", { d: "M3.5 8l4 4l-4 4h4.5l4 -4l-4 -4l-4.5 0" }, { r: "slide", x: 1, y: 0, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.88 9L7.63 9L10.63 12L7.63 15L5.88 15L8.38 12.5L8.5 11.75Z" }, { r: "slide", x: 1, y: 0, a: 2 }],
    ["path", { d: "M14.88 9L16.63 9L19.63 12L16.63 15L14.88 15L17.38 12.5L17.5 11.75Z" }, { r: "slide", d: 0.1, x: 1, y: 0, a: 2 }],
    ["path", { d: "M12.5 8l4 4l-4 4h4.5l4 -4l-4 -4l-4.5 0", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: 0, a: 2 }],
    ["path", { d: "M3.5 8l4 4l-4 4h4.5l4 -4l-4 -4l-4.5 0", fill: "none" }, { r: "slide", x: 1, y: 0, a: 2 }],
  ],
});
