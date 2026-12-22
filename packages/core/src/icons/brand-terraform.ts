import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-terraform" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandTerraform = icon("BrandTerraform", "brand-terraform", {
  nodes: [
    [
      "path",
      {
        d: "M15 15.5l-11.476 -6.216a1 1 0 0 1 -.524 -.88v-4.054a1.35 1.35 0 0 1 2.03 -1.166l9.97 5.816v10.65a1.35 1.35 0 0 1 -2.03 1.166l-3.474 -2.027a1 1 0 0 1 -.496 -.863v-11.926",
      },
    ],
    ["path", { d: "M15 15.5l5.504 -3.21a1 1 0 0 0 .496 -.864v-3.576a1.35 1.35 0 0 0 -2.03 -1.166l-3.97 2.316" }, { r: "pop", d: 0.1, o: [18, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.25 4L5 4.25L5.88 4.88L8 6L8 10.5L6.63 9.88L6.38 9.63L5 8.88L4.75 8.88L4 8.38L4 4.25Z" }],
    ["path", { d: "M10 7.25L14 9.5L14 13.75L12.63 13.13L12.38 12.88L10 11.63Z" }],
    ["path", { d: "M19.5 7.5L19.75 7.5L20 7.75L20 11.38L16 13.75L16 9.5L16.63 9.25Z" }, { r: "pop", d: 0.1, o: [18, 11] }],
    ["path", { d: "M10 14L11.38 14.63L11.63 14.88L14 16.13L14 19.75L13.75 20L13.25 19.88L10 17.88Z" }],
    [
      "path",
      {
        d: "M15 15.5l-11.476 -6.216a1 1 0 0 1 -.524 -.88v-4.054a1.35 1.35 0 0 1 2.03 -1.166l9.97 5.816v10.65a1.35 1.35 0 0 1 -2.03 1.166l-3.474 -2.027a1 1 0 0 1 -.496 -.863v-11.926",
        fill: "none",
      },
    ],
    ["path", { d: "M14.57 15.27L9.37 12.45" }, undefined, "cut"],
    ["path", { d: "M15 9.25L15 14.2" }, undefined, "cut"],
    ["path", { d: "M9 11.96L9 6.25" }, undefined, "cut"],
    ["path", { d: "M15 15.5l5.504 -3.21a1 1 0 0 0 .496 -.864v-3.576a1.35 1.35 0 0 0 -2.03 -1.166l-3.97 2.316", fill: "none" }, { r: "pop", d: 0.1, o: [18, 11] }],
  ],
});
