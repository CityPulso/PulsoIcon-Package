import { icon } from "../icon.js";

// Adapted from Tabler Icons "pointer-search" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PointerSearch = icon("PointerSearch", "pointer-search", {
  nodes: [
    ["path", { d: "M14.778 12.222l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8" }, { r: "tilt", o: [18, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18 16L19.13 16.38L19.63 16.88L20 18L19.63 19.13L19.13 19.63L18 20L16.88 19.63L16.38 19.13L16 18L16.38 16.88L16.88 16.38Z" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M14.778 12.222l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093", fill: "none" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8", fill: "none" }, { r: "tilt", o: [18, 18] }],
  ],
});
