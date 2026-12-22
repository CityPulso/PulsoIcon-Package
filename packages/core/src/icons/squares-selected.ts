import { icon } from "../icon.js";

// Adapted from Tabler Icons "squares-selected" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SquaresSelected = icon("SquaresSelected", "squares-selected", {
  nodes: [
    ["path", { d: "M8 10a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" }, { r: "slide", d: 0, x: 1, y: 1, a: 1 }],
    ["path", { d: "M8 14.5l6.492 -6.492" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M13.496 20l6.504 -6.504l-6.504 6.504" }, { r: "fade", d: 0.2 }],
    ["path", { d: "M8.586 19.414l10.827 -10.827" }, { r: "fade", d: 0.15 }],
    ["path", { d: "M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2" }, { r: "slide", d: 0, x: -1, y: -1, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M5.88 5L14.13 5L14.5 5.13L14.88 5.5L15 5.88L15 7L9.38 7L8.5 7.38L7.63 8.13L7 9.38L7 15L5.88 15L5.5 14.88L5.13 14.5L5 14.13L5 5.88L5.13 5.5L5.5 5.13Z" },
      { r: "slide", d: 0, x: -1, y: -1, a: 1 },
    ],
    ["path", { d: "M9.88 9L12.13 9L9 12.13L9 9.88L9.13 9.5L9.5 9.13Z" }, { r: "slide", d: 0, x: 1, y: 1, a: 1 }],
    ["path", { d: "M14.88 9L17.63 9L9 17.63L9 14.88Z" }, { r: "fade", d: 0.15 }],
    ["path", { d: "M19 10.38L19 13L18.63 13.5L13 19L10.38 19Z" }, { r: "fade", d: 0.2 }],
    ["path", { d: "M19 15.88L19 18.13L18.88 18.5L18.5 18.88L18.13 19L15.88 19Z" }, { r: "fade", d: 0.2 }],
    ["path", { d: "M8 10a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8", fill: "none" }, { r: "slide", d: 0, x: 1, y: 1, a: 1 }],
    ["path", { d: "M8 10L8.15 9.23L8.46 8.74L8.89 8.34L9.61 8.04L16 8" }, { r: "slide", d: 0, x: 1, y: 1, a: 1 }, "cut"],
    ["path", { d: "M8 16L8 10" }, { r: "slide", d: 0, x: 1, y: 1, a: 1 }, "cut"],
    ["path", { d: "M8 14.5l6.492 -6.492" }, { r: "fade", d: 0.1 }, "cut"],
    ["path", { d: "M13.496 20l6.504 -6.504l-6.504 6.504", fill: "none" }, { r: "fade", d: 0.2 }],
    ["path", { d: "M14.02 19.47L19.47 14.02" }, { r: "fade", d: 0.2 }, "cut"],
    ["path", { d: "M19.47 14.02L14.02 19.47" }, { r: "fade", d: 0.2 }, "cut"],
    ["path", { d: "M8.586 19.414l10.827 -10.827" }, { r: "fade", d: 0.15 }, "cut"],
    ["path", { d: "M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2", fill: "none" }, { r: "slide", d: 0, x: -1, y: -1, a: 1 }],
  ],
});
