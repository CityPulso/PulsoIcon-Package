import { icon } from "../icon.js";

// Adapted from Tabler Icons "building-garage" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BuildingGarage = icon("BuildingGarage", "building-garage", {
  nodes: [
    ["path", { d: "M5 12l-2 0l9 -9l9 9l-2 0" }],
    ["path", { d: "M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" }],
    ["path", { d: "M9 21v-7a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v7" }],
    ["path", { d: "M9 17h6" }, { r: "slide", y: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4.38L18.63 11L18 11.75L18 19.13L17.88 19.5L17.5 19.88L17.13 20L16 20L16 13.5L15.63 12.75L15.25 12.38L14.5 12L9.5 12L8.75 12.38L8.38 12.75L8 13.5L8 20L6.88 20L6.5 19.88L6.13 19.5L6 19.13L6 11.75L5.38 11Z",
      },
    ],
    ["path", { d: "M10 14L14 14L14 16L10 16Z" }],
    ["path", { d: "M10 18L14 18L14 20L10 20Z" }],
    ["path", { d: "M5 12l-2 0l9 -9l9 9l-2 0", fill: "none" }],
    ["path", { d: "M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7", fill: "none" }],
    ["path", { d: "M9 21v-7a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v7" }, undefined, "cut"],
    ["path", { d: "M9 17h6" }, { r: "slide", y: -1, a: 1.5 }, "cut"],
  ],
});
