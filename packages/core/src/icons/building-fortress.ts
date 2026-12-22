import { icon } from "../icon.js";

// Adapted from Tabler Icons "building-fortress" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BuildingFortress = icon("BuildingFortress", "building-fortress", {
  nodes: [
    ["path", { d: "M7 21h1a1 1 0 0 0 1 -1v-1a3 3 0 0 1 6 0m3 2h1a1 1 0 0 0 1 -1v-15l-3 -2l-3 2v6h-4v-6l-3 -2l-3 2v15a1 1 0 0 0 1 1h2m8 -2v1a1 1 0 0 0 1 1h2" }],
    ["path", { d: "M7 7v.01" }, { r: "flicker" }],
    ["path", { d: "M7 10v.01" }, { r: "flicker", d: 0.1 }],
    ["path", { d: "M7 13v.01" }, { r: "flicker", d: 0.2 }],
    ["path", { d: "M17 7v.01" }, { r: "flicker", d: 0.05 }],
    ["path", { d: "M17 10v.01" }, { r: "flicker", d: 0.15 }],
    ["path", { d: "M17 13v.01" }, { r: "flicker", d: 0.25 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.88 4.25L7.13 4.25L7.5 4.63L9 5.5L9 11.25L9.75 12L14.25 12L14.5 11.88L15 11.25L15 5.5L15.38 5.38L16.88 4.25L17.13 4.25L17.5 4.63L19 5.5L19 20L16 20L15.88 17.88L15.25 16.63L14 15.5L12.5 15L11.5 15L11.38 15.13L10.5 15.25L9.63 15.75L8.75 16.63L8.13 17.88L8 20L5 20L5 5.5L5.38 5.38Z",
      },
    ],
    ["path", { d: "M7 21h1a1 1 0 0 0 1 -1v-1a3 3 0 0 1 6 0m3 2h1a1 1 0 0 0 1 -1v-15l-3 -2l-3 2v6h-4v-6l-3 -2l-3 2v15a1 1 0 0 0 1 1h2m8 -2v1a1 1 0 0 0 1 1h2", fill: "none" }],
    ["path", { d: "M7 7v.01" }, { r: "flicker" }, "cut"],
    ["path", { d: "M7 10v.01" }, { r: "flicker", d: 0.1 }, "cut"],
    ["path", { d: "M7 13v.01" }, { r: "flicker", d: 0.2 }, "cut"],
    ["path", { d: "M17 7v.01" }, { r: "flicker", d: 0.05 }, "cut"],
    ["path", { d: "M17 10v.01" }, { r: "flicker", d: 0.15 }, "cut"],
    ["path", { d: "M17 13v.01" }, { r: "flicker", d: 0.25 }, "cut"],
  ],
});
