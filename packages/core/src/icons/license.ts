import { icon } from "../icon.js";

// Adapted from Tabler Icons "license" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const License = icon("License", "license", {
  nodes: [
    ["path", { d: "M15 21h-9a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 0 0 4 0v-14a2 2 0 1 1 2 2h-2m2 -4h-11a3 3 0 0 0 -3 3v11" }],
    ["path", { d: "M9 7l4 0" }, { r: "growX", o: [9, 7] }],
    ["path", { d: "M9 11l4 0" }, { r: "growX", d: 0.15, o: [9, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7.63 4L16.25 4L16 4.63L16 19L15.75 19.63L15.38 19.88L15 20L14.25 19.63L14 19L14 16.75L13.25 16L6 16L6 5.63L6.5 4.63Z" }],
    ["path", { d: "M4 18L12 18L12 19.5L12.13 19.63L12.13 20L5.63 20L4.5 19.38L4 18.38Z" }],
    ["path", { d: "M15 21h-9a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 0 0 4 0v-14a2 2 0 1 1 2 2h-2m2 -4h-11a3 3 0 0 0 -3 3v11", fill: "none" }],
    ["path", { d: "M5 17L13 17L13 19L13.15 19.77L13.59 20.41L13.75 20.52" }, undefined, "cut"],
    ["path", { d: "M9 7l4 0" }, { r: "growX", o: [9, 7] }, "cut"],
    ["path", { d: "M9 11l4 0" }, { r: "growX", d: 0.15, o: [9, 11] }, "cut"],
  ],
});
