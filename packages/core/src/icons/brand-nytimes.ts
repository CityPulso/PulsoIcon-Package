import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-nytimes" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandNytimes = icon("BrandNytimes", "brand-nytimes", {
  nodes: [
    ["path", { d: "M11.036 5.058a8 8 0 1 0 8.706 9.965" }, { r: "draw" }],
    ["path", { d: "M12 21v-11l-7.5 4" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M17.5 3a2.5 2.5 0 1 1 0 5l-11 -5a2.5 2.5 0 0 0 -.67 4.91" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M9 12v8" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M16 13h-.01" }, { r: "pop", d: 0.35, o: [16, 13] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.38 4L8.5 5L6.88 5.63L5.75 6.75L5.38 6.5L5 5.75L5 5.38L5.5 4.38Z" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M10.88 11.75L11 11.75L11 19.63L10 19.63L10 12.25L10.25 12L10.5 12Z" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M8 13.25L8 18.38L7.88 18.38L6.75 17.5L5.38 14.75L5.63 14.5L7.25 13.75Z" }, { r: "draw" }],
    ["path", { d: "M11.036 5.058a8 8 0 1 0 8.706 9.965", fill: "none" }, { r: "draw" }],
    ["path", { d: "M12 21v-11l-7.5 4", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M5.16 13.65L4.72 13.88" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M17.5 3a2.5 2.5 0 1 1 0 5l-11 -5a2.5 2.5 0 0 0 -.67 4.91", fill: "none" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M9 12v8" }, { r: "draw", d: 0.2 }, "cut"],
    ["path", { d: "M16 13h-.01", fill: "none" }, { r: "pop", d: 0.35, o: [16, 13] }],
  ],
});
