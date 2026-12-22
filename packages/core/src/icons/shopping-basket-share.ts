import { icon } from "../icon.js";

// Adapted from Tabler Icons "basket-share" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ShoppingBasketShare = icon("ShoppingBasketShare", "shopping-basket-share", {
  nodes: [
    ["path", { d: "M17 10l-2 -6" }],
    ["path", { d: "M7 10l2 -6" }],
    ["path", { d: "M12.5 20h-5.256a3 3 0 0 1 -2.965 -2.544l-1.255 -7.152a2 2 0 0 1 1.977 -2.304h13.999a2 2 0 0 1 1.977 2.304l-.478 2.723" }],
    ["path", { d: "M14 14a2 2 0 1 0 -2 2" }],
    ["path", { d: "M16 22l5 -5" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
    ["path", { d: "M21 21.5v-4.5h-4.5" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.88 9L6.25 9L6 9.63L6 10.25L6.75 11L7.25 11L7.88 10.5L8.38 9L15.63 9L16.13 10.5L16.5 10.88L16.88 11L16.88 13.88L15 13.88L14.63 12.5L13.5 11.38L13 11.13L11.38 11L10.38 11.5L9.5 12.38L9 13.38L9.13 15L9.38 15.5L10.75 16.75L11.13 16.75L11.63 17L12.25 17L12.88 16.38L12.88 19.13L12.75 19L7 19L6.88 18.88L6.5 18.88L5.38 17.75L5.13 16L5 15.88L5 15.25L4.75 14.5L4.75 13.88L4.5 13.13L4.13 10.25L4 10.13L4.13 9.5L4.5 9.13Z",
      },
    ],
    ["path", { d: "M17.75 9L19.13 9L19.5 9.13L19.88 9.5L20 10.13L19.88 10.25L19.75 11.63L19.5 12.38L19.5 13.25L20.13 13.88L17.25 13.88L17.25 11L18 10.25L18 9.63Z" }],
    ["path", { d: "M11.63 13.13L12.38 13.13L12.75 13.5L12.88 14L13.38 14.75L13 15.38L13 15.88L12.88 15.5L12.5 15.13L11.5 14.75L11.13 14.38L11.13 13.63Z" }],
    ["path", { d: "M17 10l-2 -6" }, undefined, "line"],
    ["path", { d: "M7 10l2 -6" }, undefined, "line"],
    ["path", { d: "M12.5 20h-5.256a3 3 0 0 1 -2.965 -2.544l-1.255 -7.152a2 2 0 0 1 1.977 -2.304h13.999a2 2 0 0 1 1.977 2.304l-.478 2.723", fill: "none" }],
    ["path", { d: "M14 14a2 2 0 1 0 -2 2" }, undefined, "cut"],
    ["path", { d: "M16 22l5 -5", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
    ["path", { d: "M21 21.5v-4.5h-4.5", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
  ],
});
