import { icon } from "../icon.js";

// Adapted from Tabler Icons "moon-first-quarter" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MoonFirstQuarter = icon("MoonFirstQuarter", "moon-first-quarter", {
  nodes: [
    ["path", { d: "M10.24 3.17a9 9 0 1 1 0 17.66" }],
    ["path", { d: "M12 3v18" }, { r: "draw" }],
    ["path", { d: "M7 19.48a9 9 0 0 1 -2.48 -2.48" }, { r: "fade" }],
    ["path", { d: "M3.17 13.76a9 9 0 0 1 0 -3.52" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M4.52 7a9 9 0 0 1 2.48 -2.48" }, { r: "fade", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13 4.25L13.88 4.25L16 5.38L16.25 5.38L17.38 6.25L19.25 8.75L19.5 10.38L19.88 11.5L19.88 12.5L19.75 12.63L19.13 15.5L16.88 18.25L13.88 19.75L13 19.75Z" }],
    ["path", { d: "M10.24 3.17a9 9 0 1 1 0 17.66", fill: "none" }],
    ["path", { d: "M12 3v18", fill: "none" }, { r: "draw" }],
    ["path", { d: "M7 19.48a9 9 0 0 1 -2.48 -2.48", fill: "none" }, { r: "fade" }],
    ["path", { d: "M3.17 13.76a9 9 0 0 1 0 -3.52", fill: "none" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M4.52 7a9 9 0 0 1 2.48 -2.48", fill: "none" }, { r: "fade", d: 0.2 }],
  ],
});
