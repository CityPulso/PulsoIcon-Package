import { icon } from "../icon.js";

// Adapted from Tabler Icons "basket-code" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ShoppingBasketCode = icon("ShoppingBasketCode", "shopping-basket-code", {
  nodes: [
    ["path", { d: "M17 10l-2 -6" }],
    ["path", { d: "M7 10l2 -6" }],
    ["path", { d: "M11 20h-3.756a3 3 0 0 1 -2.965 -2.544l-1.255 -7.152a2 2 0 0 1 1.977 -2.304h13.999a2 2 0 0 1 1.977 2.304c-.21 1.202 -.37 2.104 -.475 2.705" }],
    ["path", { d: "M10 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }],
    ["path", { d: "M20 21l2 -2l-2 -2" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M17 17l-2 2l2 2" }, { r: "slide", x: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.88 9L6.25 9L6 9.63L6 10.25L6.75 11L7.25 11L7.88 10.5L8.38 9L15.63 9L16.13 10.5L16.5 10.88L16.88 11L16.88 13.88L15 13.88L14.88 13L14.38 12.13L13.88 11.63L13 11.13L12.63 11.13L12.5 11L11 11.13L10.13 11.63L9.38 12.5L9 13.5L9 14.5L9.38 15.5L10.13 16.38L11 16.88L11.88 17L11.88 19.63L11.25 19L7 19L6.88 18.88L6.5 18.88L5.38 17.75L5.13 16L5 15.88L5 15.25L4.75 14.5L4.75 13.88L4.5 13.13L4.13 10.25L4 10.13L4.13 9.5L4.5 9.13Z",
      },
    ],
    ["path", { d: "M17.75 9L19.13 9L19.5 9.13L19.88 9.5L20 10.25L19.88 10.38L19.75 11.63L19.5 12.38L19.5 13.25L20.13 13.88L17.25 13.88L17.25 11L18 10.25L18 9.63Z" }],
    ["path", { d: "M12 13L12.63 13.25L13 14L12 15L11.38 14.75L11 14L11.25 13.38Z" }],
    ["path", { d: "M17 10l-2 -6" }, undefined, "line"],
    ["path", { d: "M7 10l2 -6" }, undefined, "line"],
    ["path", { d: "M11 20h-3.756a3 3 0 0 1 -2.965 -2.544l-1.255 -7.152a2 2 0 0 1 1.977 -2.304h13.999a2 2 0 0 1 1.977 2.304c-.21 1.202 -.37 2.104 -.475 2.705", fill: "none" }],
    ["path", { d: "M10 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, undefined, "cut"],
    ["path", { d: "M20 21l2 -2l-2 -2", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M17 17l-2 2l2 2", fill: "none" }, { r: "slide", x: -1, a: 1.5 }],
  ],
});
