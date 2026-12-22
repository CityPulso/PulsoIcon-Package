import { icon } from "../icon.js";

// Adapted from Tabler Icons "shopping-bag-search" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ShoppingBagSearch = icon("ShoppingBagSearch", "shopping-bag-search", {
  nodes: [
    ["path", { d: "M11.5 21h-2.926a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304h11.339a2 2 0 0 1 1.977 2.304l-.117 .761" }],
    ["path", { d: "M9 11v-5a3 3 0 0 1 6 0v5" }],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8" }, { r: "tilt", o: [18, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.13 9L8 9L8 11.25L8.13 11.5L8.75 12L9.25 12L9.63 11.75L9.88 11.75L12.13 13.13L11.88 14L11.88 20.13L11.75 20L8.38 20L7.38 19.63L6.88 19L6.5 17.88L6.5 17.13L6.38 17L6 13.88L5.75 13L5.63 11.38L5.38 10.5L5.38 9.75Z",
      },
    ],
    ["path", { d: "M10 9L14 9L14 11.25L14.63 11.88L13.38 12L12.25 12.75L10.13 11.5L10 11.38Z" }],
    ["path", { d: "M16 9L17.88 9L18.38 9.25L18.63 9.75L18.5 11.38L18.88 11.88L15.38 11.88L16 11.25Z" }],
    ["path", { d: "M11.5 21h-2.926a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304h11.339a2 2 0 0 1 1.977 2.304l-.117 .761", fill: "none" }],
    ["path", { d: "M9 11v-5a3 3 0 0 1 6 0v5" }, undefined, "line"],
    ["path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "tilt", o: [18, 18] }],
    ["path", { d: "M20.2 20.2l1.8 1.8", fill: "none" }, { r: "tilt", o: [18, 18] }],
  ],
});
