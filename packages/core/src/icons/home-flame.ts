import { icon } from "../icon.js";

// Adapted from Tabler Icons "home-flame" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HomeFlame = icon("HomeFlame", "home-flame", {
  nodes: [
    ["path", { d: "M5 12h-2l9 -9l6 6" }],
    ["path", { d: "M5 12v7c0 1.105 .895 2 2 2h3.361" }],
    ["path", { d: "M9 21v-6c0 -1.105 .895 -2 2 -2h1.831h.169" }],
    [
      "path",
      {
        d: "M15.5 16q 2.5 1.5 2.5 -1v-2c0 0 4 1.06 4 5c0 1.664 -.649 3.338 -2 4v-.25c0 -.957 -1.053 -1.75 -2 -1.75c-.947 0 -2 .793 -2 1.75v.25c-1.351 -.662 -2 -2 -2 -3.5c0 -1.5 1.5 -2.5 1.5 -2.5",
      },
      { r: "sway", a: 5, o: [18, 22] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M19 14.63L20.13 15.5L20.88 16.88L21 18.5L20.88 18.63L20.88 19.25L20.5 20.13L19 19.13L18.63 19L17.38 19L16.5 19.38L15.5 20.25L15.13 19.5L15.13 19L15 18.88L15 18.38L15.25 17.63L15.63 17.25L16.75 17.63L17.25 17.63L18 17.38L18.63 16.75L18.88 16.25L19 15.88Z",
      },
      { r: "sway", a: 5, o: [18, 22] },
    ],
    ["path", { d: "M5 12h-2l9 -9l6 6", fill: "none" }],
    ["path", { d: "M5 12v7c0 1.105 .895 2 2 2h3.361", fill: "none" }],
    ["path", { d: "M9 21v-6c0 -1.105 .895 -2 2 -2h1.831h.169", fill: "none" }],
    [
      "path",
      {
        d: "M15.5 16q 2.5 1.5 2.5 -1v-2c0 0 4 1.06 4 5c0 1.664 -.649 3.338 -2 4v-.25c0 -.957 -1.053 -1.75 -2 -1.75c-.947 0 -2 .793 -2 1.75v.25c-1.351 -.662 -2 -2 -2 -3.5c0 -1.5 1.5 -2.5 1.5 -2.5",
        fill: "none",
      },
      { r: "sway", a: 5, o: [18, 22] },
    ],
  ],
});
