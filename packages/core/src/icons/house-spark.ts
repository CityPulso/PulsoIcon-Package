import { icon } from "../icon.js";

// Adapted from Tabler Icons "home-spark" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HouseSpark = icon("HouseSpark", "house-spark", {
  nodes: [
    ["path", { d: "M5 12h-2l9 -9l9 9h-2" }],
    ["path", { d: "M5 12v7a2 2 0 0 0 2 2h5" }],
    ["path", { d: "M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2" }],
    ["path", { d: "M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5" }, { r: "twinkle", d: 0.1, o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M19 17.75L20.25 19L19 20.25L17.75 19Z" }, { r: "twinkle", d: 0.1, o: [19, 19] }],
    ["path", { d: "M5 12h-2l9 -9l9 9h-2", fill: "none" }],
    ["path", { d: "M5 12v7a2 2 0 0 0 2 2h5", fill: "none" }],
    ["path", { d: "M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2", fill: "none" }],
    [
      "path",
      { d: "M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5", fill: "none" },
      { r: "twinkle", d: 0.1, o: [19, 19] },
    ],
  ],
});
