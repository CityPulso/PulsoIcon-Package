import { icon } from "../icon.js";

// Adapted from Tabler Icons "layers-selected" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LayersSelected = icon("LayersSelected", "layers-selected", {
  nodes: [
    ["path", { d: "M8 10.5l6.492 -6.492" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M13.496 16l6.504 -6.504l-6.504 6.504" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M8.586 15.414l10.827 -10.827" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M8 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" }, { r: "float" }],
    ["path", { d: "M16 16v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2h2" }, { r: "slide", d: 0.05, x: -1, y: 1, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.88 5L12.13 5L9 8.13L9 5.88L9.13 5.5L9.5 5.13Z" }, { r: "float" }],
    ["path", { d: "M14.88 5L17.63 5L9 13.63L9 10.88Z" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M19 6.38L19 9L18.63 9.5L13 15L10.38 15Z" }, { r: "draw", d: 0.3 }],
    [
      "path",
      { d: "M5.88 9L7 9L7 14.63L7.63 15.88L8.5 16.63L9.38 17L15 17L15 18.13L14.88 18.5L14.5 18.88L14.13 19L5.88 19L5.5 18.88L5.13 18.5L5 18.13L5 9.88L5.13 9.5L5.5 9.13Z" },
      { r: "slide", d: 0.05, x: -1, y: 1, a: 1 },
    ],
    ["path", { d: "M19 11.88L19 14.13L18.88 14.5L18.5 14.88L18.13 15L15.88 15Z" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M8 10.5l6.492 -6.492" }, { r: "draw", d: 0.2 }, "cut"],
    ["path", { d: "M13.496 16l6.504 -6.504l-6.504 6.504" }, { r: "draw", d: 0.3 }, "cut"],
    ["path", { d: "M8.586 15.414l10.827 -10.827" }, { r: "draw", d: 0.25 }, "cut"],
    ["path", { d: "M8 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8", fill: "none" }, { r: "float" }],
    ["path", { d: "M16 16L10 16L9.23 15.85L8.59 15.41L8.15 14.77L8 14L8 8" }, { r: "float" }, "cut"],
    ["path", { d: "M16 16v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2h2", fill: "none" }, { r: "slide", d: 0.05, x: -1, y: 1, a: 1 }],
  ],
});
