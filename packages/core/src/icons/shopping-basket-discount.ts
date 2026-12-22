import { icon } from "../icon.js";

// Adapted from Tabler Icons "basket-discount" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ShoppingBasketDiscount = icon("ShoppingBasketDiscount", "shopping-basket-discount", {
  nodes: [
    ["path", { d: "M17 10l-2 -6" }],
    ["path", { d: "M7 10l2 -6" }],
    ["path", { d: "M12.5 20h-5.256a3 3 0 0 1 -2.965 -2.544l-1.255 -7.152a2 2 0 0 1 1.977 -2.304h13.999a2 2 0 0 1 1.977 2.304l-.394 2.248" }],
    ["path", { d: "M13.856 13.254a2 2 0 1 0 -1.856 2.746" }],
    ["path", { d: "M16 21l5 -5" }, { r: "draw" }],
    ["path", { d: "M21 21v.01" }, { r: "pop", d: 0.3, o: [21, 21] }],
    ["path", { d: "M16 16v.01" }, { r: "pop", d: 0.2, o: [16, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.88 9L6.25 9L6 9.63L6 10.25L6.75 11L7.25 11L7.88 10.5L8.38 9L15.63 9L16.13 10.5L16.5 10.88L16.88 11L16.88 12.88L15 12.88L14.88 13L13.75 11.5L12.63 11L11.75 11L11.63 11.13L10.88 11.13L9.88 11.88L9.5 12.25L9.25 12.75L9.25 13.13L9 13.5L9.13 15L9.38 15.5L10.5 16.63L11.63 17L12.25 17L12.88 16.38L12.88 19.13L12.75 19L7 19L6.25 18.75L5.5 18L5.13 16.63L5 15.25L4.75 14.5L4.75 13.88L4.63 13.75L4.13 10.25L4 10.13L4.13 9.5L4.5 9.13Z",
      },
    ],
    ["path", { d: "M17.75 9L19.13 9L19.5 9.13L19.88 9.5L20 10.13L19.88 10.25L19.88 10.88L19.63 11.75L19.63 12.75L19.75 12.88L17.25 12.88L17.25 11L18 10.25L18 9.63Z" }],
    ["path", { d: "M11.63 13.13L12.38 13.13L13.25 14L13 14.38L12.88 15.63L12.5 15.13L11.25 14.63L11.13 13.75Z" }],
    ["path", { d: "M17 10l-2 -6" }, undefined, "line"],
    ["path", { d: "M7 10l2 -6" }, undefined, "line"],
    ["path", { d: "M12.5 20h-5.256a3 3 0 0 1 -2.965 -2.544l-1.255 -7.152a2 2 0 0 1 1.977 -2.304h13.999a2 2 0 0 1 1.977 2.304l-.394 2.248", fill: "none" }],
    ["path", { d: "M13.856 13.254a2 2 0 1 0 -1.856 2.746" }, undefined, "cut"],
    ["path", { d: "M16 21l5 -5", fill: "none" }, { r: "draw" }],
    ["path", { d: "M21 21v.01", fill: "none" }, { r: "pop", d: 0.3, o: [21, 21] }],
    ["path", { d: "M16 16v.01", fill: "none" }, { r: "pop", d: 0.2, o: [16, 16] }],
  ],
});
