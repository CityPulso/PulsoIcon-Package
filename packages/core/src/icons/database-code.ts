import { icon } from "../icon.js";

// Adapted from Tabler Icons "database-code" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DatabaseCode = icon("DatabaseCode", "database-code", {
  nodes: [
    ["path", { d: "M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0" }],
    ["path", { d: "M4 6v6c0 1.575 3.238 2.867 7.354 2.99" }],
    ["path", { d: "M19.993 12.125c.005 -.041 .007 -.083 .007 -.125v-6" }],
    ["path", { d: "M4 12v6c0 1.322 2.282 2.445 5.45 2.844" }],
    ["path", { d: "M20 21l2 -2l-2 -2" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M17 17l-2 2l2 2" }, { r: "slide", x: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.5 4L14.25 4.13L14.38 4.25L15 4.25L15.13 4.38L16.63 4.63L18.38 5.38L18.88 6L18.38 6.63L17.38 7.13L15.63 7.63L14.38 7.75L14.25 7.88L12.63 7.88L12.5 8L9.75 7.88L9.63 7.75L9 7.75L8.88 7.63L7.38 7.38L5.63 6.63L5.25 6.25L5.13 6L5.63 5.38L6.63 4.88L8.38 4.38L9.63 4.25L9.75 4.13L11.38 4.13Z",
      },
    ],
    ["path", { d: "M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0", fill: "none" }],
    ["path", { d: "M4.51 6.96L4.61 7.15L4.83 7.27" }, undefined, "cut"],
    ["path", { d: "M19.17 7.27L19.39 7.15L19.49 6.96" }, undefined, "cut"],
    ["path", { d: "M4 6v6c0 1.575 3.238 2.867 7.354 2.99", fill: "none" }],
    ["path", { d: "M19.993 12.125c.005 -.041 .007 -.083 .007 -.125v-6", fill: "none" }],
    ["path", { d: "M4 12v6c0 1.322 2.282 2.445 5.45 2.844", fill: "none" }],
    ["path", { d: "M20 21l2 -2l-2 -2", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M17 17l-2 2l2 2", fill: "none" }, { r: "slide", x: -1, a: 1.5 }],
  ],
});
