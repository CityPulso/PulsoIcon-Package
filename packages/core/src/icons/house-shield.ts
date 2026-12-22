import { icon } from "../icon.js";

// Adapted from Tabler Icons "home-shield" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HouseShield = icon("HouseShield", "house-shield", {
  nodes: [
    ["path", { d: "M5 12h-2l9 -9l7.636 7.636" }],
    ["path", { d: "M5 12v7a2 2 0 0 0 2 2h5" }],
    ["path", { d: "M9 21v-6a2 2 0 0 1 2 -2h1.5" }],
    ["path", { d: "M22 16c0 4 -2.5 6 -3.5 6s-3.5 -2 -3.5 -6c1 0 2.5 -.5 3.5 -1.5c1 1 2.5 1.5 3.5 1.5" }, { r: "pulse", d: 0.1, a: 0.15, o: [18.5, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M18.5 15.75L18.88 16.13L19.88 16.63L20.88 16.88L20.63 18.38L20.13 19.5L19 20.75L18.5 21L18 20.75L16.88 19.5L16.5 18.75L16.13 17.38L16.13 16.88L17.13 16.63L18.13 16.13Z",
      },
      { r: "pulse", d: 0.1, a: 0.15, o: [18.5, 18] },
    ],
    ["path", { d: "M5 12h-2l9 -9l7.636 7.636", fill: "none" }],
    ["path", { d: "M5 12v7a2 2 0 0 0 2 2h5", fill: "none" }],
    ["path", { d: "M9 21v-6a2 2 0 0 1 2 -2h1.5", fill: "none" }],
    ["path", { d: "M22 16c0 4 -2.5 6 -3.5 6s-3.5 -2 -3.5 -6c1 0 2.5 -.5 3.5 -1.5c1 1 2.5 1.5 3.5 1.5", fill: "none" }, { r: "pulse", d: 0.1, a: 0.15, o: [18.5, 18] }],
  ],
});
