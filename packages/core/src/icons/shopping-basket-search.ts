import { icon } from "../icon.js";

// Adapted from Tabler Icons "basket-search" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ShoppingBasketSearch = icon("ShoppingBasketSearch", "shopping-basket-search", {
  nodes: [
    ["path", { d: "M17 10l-2 -6" }],
    ["path", { d: "M7 10l2 -6" }],
    ["path", { d: "M11 20h-3.756a3 3 0 0 1 -2.965 -2.544l-1.255 -7.152a2 2 0 0 1 1.977 -2.304h13.999a2 2 0 0 1 1.977 2.304l-.215 1.227" }],
    ["path", { d: "M13.483 12.658a2 2 0 1 0 -2.162 3.224" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8" }, { r: "tilt", o: [18, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.88 9L6.25 9L6 9.63L6 10.25L6.75 11L7.25 11L7.88 10.5L8.38 9L15.63 9L16.13 10.5L16.5 10.88L16.88 11L16.88 11.88L14.13 11.88L13 11.13L11.5 11L10.5 11.38L9.88 11.88L9.5 12.25L9.13 13L9 13.38L9.13 15L9.75 16L10.13 16.38L11 16.88L11.88 16.75L11.88 19.63L11.25 19L7 19L6.88 18.88L6.5 18.88L5.5 18L5.13 16.63L5 15.25L4.75 14.5L4.75 13.88L4.63 13.75L4.13 10.25L4 10.13L4.13 9.5L4.5 9.13Z",
      },
    ],
    ["path", { d: "M11.63 13.13L12.13 13.13L11.88 14L11.88 15L11.25 14.63L11 13.88L11.25 13.38Z" }],
    ["path", { d: "M17 10l-2 -6", fill: "none" }],
    ["path", { d: "M7 10l2 -6" }, undefined, "line"],
    ["path", { d: "M11 20h-3.756a3 3 0 0 1 -2.965 -2.544l-1.255 -7.152a2 2 0 0 1 1.977 -2.304h13.999a2 2 0 0 1 1.977 2.304l-.215 1.227", fill: "none" }],
    ["path", { d: "M13.483 12.658a2 2 0 1 0 -2.162 3.224" }, undefined, "cut"],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8", fill: "none" }, { r: "tilt", o: [18, 18] }],
  ],
});
