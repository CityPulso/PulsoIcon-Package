import { icon } from "../icon.js";

// Adapted from Tabler Icons "shopping-bag-code" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ShoppingBagCode = icon("ShoppingBagCode", "shopping-bag-code", {
  nodes: [
    [
      "path",
      {
        d: "M9.535 21h-.961c-1.481 0 -2.74 -1.08 -2.965 -2.544l-1.255 -8.152c-.089 -.577 .079 -1.164 .459 -1.606c.38 -.443 .934 -.698 1.518 -.698h11.339c.584 0 1.138 .255 1.518 .698c.38 .443 .548 1.03 .459 1.606l-.264 1.714",
      },
    ],
    ["path", { d: "M9 11v-5a3 3 0 0 1 6 0v5" }],
    ["path", { d: "M20 21l2 -2l-2 -2" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M17 17l-2 2l2 2" }, { r: "slide", x: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.13 9L8 9L8 11.25L8.75 12L9.5 11.88L10 11.25L10 9L14 9L14 11.25L14.5 11.88L14.88 12L14.88 13.88L14 13.88L12.88 14.25L12.25 14.88L12 15.38L12 15.88L11.88 16L11.88 20.88L10.5 20.88L10.38 20.5L9.75 20L8.25 20L7.88 19.88L7.38 19.63L6.75 18.75L6.5 17.88L6.5 17.13L6.38 17L6 13.88L5.75 13L5.63 11.38L5.38 10.5L5.38 9.75Z",
      },
    ],
    ["path", { d: "M16 9L17.88 9L18.5 9.38L18.63 10.5L18.5 10.63L18.38 12.25L18.88 12.88L19.25 13L19.25 13.88L15.25 13.88L15.25 12L16 11.25Z" }],
    [
      "path",
      {
        d: "M9.535 21h-.961c-1.481 0 -2.74 -1.08 -2.965 -2.544l-1.255 -8.152c-.089 -.577 .079 -1.164 .459 -1.606c.38 -.443 .934 -.698 1.518 -.698h11.339c.584 0 1.138 .255 1.518 .698c.38 .443 .548 1.03 .459 1.606l-.264 1.714",
        fill: "none",
      },
    ],
    ["path", { d: "M9 11v-5a3 3 0 0 1 6 0v5" }, undefined, "line"],
    ["path", { d: "M20 21l2 -2l-2 -2", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M17 17l-2 2l2 2", fill: "none" }, { r: "slide", x: -1, a: 1.5 }],
  ],
});
