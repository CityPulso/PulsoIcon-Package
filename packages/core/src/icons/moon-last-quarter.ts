import { icon } from "../icon.js";

// Adapted from Tabler Icons "moon-last-quarter" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MoonLastQuarter = icon("MoonLastQuarter", "moon-last-quarter", {
  nodes: [
    ["path", { d: "M13.76 3.17a9 9 0 1 0 0 17.66" }],
    ["path", { d: "M12 3v18" }, { r: "draw" }],
    ["path", { d: "M17 4.52a9 9 0 0 1 2.48 2.48" }, { r: "fade" }],
    ["path", { d: "M20.83 10.24a9 9 0 0 1 0 3.52" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M19.48 17a9 9 0 0 1 -2.48 2.48" }, { r: "fade", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10.13 4.25L11 4.25L11 19.75L10.13 19.75L8 18.63L7.75 18.63L6.63 17.75L4.75 15.25L4.5 13.63L4.13 12.5L4.13 11.5L4.25 11.38L4.88 8.5L7.13 5.75Z" }],
    ["path", { d: "M13.76 3.17a9 9 0 1 0 0 17.66", fill: "none" }],
    ["path", { d: "M12 3v18", fill: "none" }, { r: "draw" }],
    ["path", { d: "M17 4.52a9 9 0 0 1 2.48 2.48", fill: "none" }, { r: "fade" }],
    ["path", { d: "M20.83 10.24a9 9 0 0 1 0 3.52", fill: "none" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M19.48 17a9 9 0 0 1 -2.48 2.48", fill: "none" }, { r: "fade", d: 0.2 }],
  ],
});
