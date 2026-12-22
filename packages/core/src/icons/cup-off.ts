import { icon } from "../icon.js";

// Adapted from Tabler Icons "cup-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CupOff = icon("CupOff", "cup-off", {
  nodes: [
    ["path", { d: "M8 8h-3v3h6m4 0h4v-3h-7" }, { r: "pulse", a: 0.04, o: [12, 14] }],
    ["path", { d: "M17.5 11l-.323 2.154m-.525 3.497l-.652 4.349h-8l-1.5 -10" }, { r: "pulse", a: 0.04, o: [12, 14] }],
    ["path", { d: "M6 8v-1c0 -.296 .064 -.577 .18 -.83m2.82 -1.17h7a2 2 0 0 1 2 2v1" }, { r: "pulse", a: 0.04, o: [12, 14] }],
    ["path", { d: "M15 5v-2" }, { r: "bounce", y: -1, a: 1, o: [15, 5] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M7.63 12L10.63 12L15.5 16.88L15.5 17.75L15.38 17.88L15.13 20L8.88 20L8.63 17.88L8.5 17.75L8.5 17L8.38 16.88L8.38 16.13L8.25 16L8 13.75L7.88 13.63L7.88 12.88Z" },
      { r: "pulse", a: 0.04, o: [12, 14] },
    ],
    ["path", { d: "M8 8h-3v3h6m4 0h4v-3h-7", fill: "none" }, { r: "pulse", a: 0.04, o: [12, 14] }],
    ["path", { d: "M9.25 11L10.25 11" }, { r: "pulse", a: 0.04, o: [12, 14] }, "cut"],
    ["path", { d: "M17.5 11l-.323 2.154m-.525 3.497l-.652 4.349h-8l-1.5 -10", fill: "none" }, { r: "pulse", a: 0.04, o: [12, 14] }],
    ["path", { d: "M16.54 17.38L16.43 18.1" }, { r: "pulse", a: 0.04, o: [12, 14] }, "cut"],
    ["path", { d: "M6 8v-1c0 -.296 .064 -.577 .18 -.83m2.82 -1.17h7a2 2 0 0 1 2 2v1", fill: "none" }, { r: "pulse", a: 0.04, o: [12, 14] }],
    ["path", { d: "M15 5v-2", fill: "none" }, { r: "bounce", y: -1, a: 1, o: [15, 5] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
