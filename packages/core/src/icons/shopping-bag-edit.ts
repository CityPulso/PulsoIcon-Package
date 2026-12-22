import { icon } from "../icon.js";

// Adapted from Tabler Icons "shopping-bag-edit" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ShoppingBagEdit = icon("ShoppingBagEdit", "shopping-bag-edit", {
  nodes: [
    ["path", { d: "M11 21h-2.426a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304h11.339a2 2 0 0 1 1.977 2.304l-.109 .707" }],
    ["path", { d: "M9 11v-5a3 3 0 0 1 6 0v5" }],
    ["path", { d: "M18.42 15.61a2.1 2.1 0 0 1 2.97 2.97l-3.39 3.42h-3v-3l3.42 -3.39" }, { r: "tilt", d: 0.1, o: [15, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.13 9L8 9L8 11.25L8.13 11.5L8.75 12L9.25 12L9.63 11.75L9.88 11.75L12.13 13.13L11.88 14L11.88 20.63L11.25 20L8.38 20L8.25 19.88L7.88 19.88L7.13 19.38L6.63 18.5L6.5 17.13L6.25 16.25L6.25 15.5L6 14.63L6 13.88L5.75 13L5.75 12.25L5.63 12.13L5.63 11.38L5.38 10.5L5.38 9.75Z",
      },
    ],
    ["path", { d: "M10 9L14 9L14 11.25L14.63 11.88L13.38 12L12.25 12.75L10.13 11.5L10 11.38Z" }],
    ["path", { d: "M16 9L17.88 9L18.38 9.25L18.63 9.75L18.5 11.25L19.13 11.88L15.38 11.88L16 11.25Z" }],
    ["path", { d: "M11 21h-2.426a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304h11.339a2 2 0 0 1 1.977 2.304l-.109 .707", fill: "none" }],
    ["path", { d: "M9 11v-5a3 3 0 0 1 6 0v5" }, undefined, "line"],
    ["path", { d: "M18.42 15.61a2.1 2.1 0 0 1 2.97 2.97l-3.39 3.42h-3v-3l3.42 -3.39" }, { r: "tilt", d: 0.1, o: [15, 21] }],
  ],
});
