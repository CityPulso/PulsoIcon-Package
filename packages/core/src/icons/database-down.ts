import { icon } from "../icon.js";

// Adapted from Tabler Icons "database-down" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DatabaseDown = icon("DatabaseDown", "database-down", {
  nodes: [
    ["path", { d: "M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0" }],
    ["path", { d: "M4 6v6c0 1.657 3.582 3 8 3c1.137 0 2.22 -.089 3.199 -.25" }],
    ["path", { d: "M19.993 12.124c.004 -.041 .007 -.083 .007 -.124v-6" }],
    ["path", { d: "M4 12v6c0 1.657 3.582 3 8 3c.179 0 .356 -.002 .531 -.007" }],
    ["path", { d: "M19 16v6" }, { r: "slide", y: 1, a: 2 }],
    ["path", { d: "M22 19l-3 3l-3 -3" }, { r: "slide", y: 1, a: 2 }],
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
    ["path", { d: "M4 6v6c0 1.657 3.582 3 8 3c1.137 0 2.22 -.089 3.199 -.25", fill: "none" }],
    ["path", { d: "M19.993 12.124c.004 -.041 .007 -.083 .007 -.124v-6", fill: "none" }],
    ["path", { d: "M4 12v6c0 1.657 3.582 3 8 3c.179 0 .356 -.002 .531 -.007", fill: "none" }],
    ["path", { d: "M19 16v6", fill: "none" }, { r: "slide", y: 1, a: 2 }],
    ["path", { d: "M22 19l-3 3l-3 -3", fill: "none" }, { r: "slide", y: 1, a: 2 }],
  ],
});
