import { icon } from "../icon.js";

// Adapted from Tabler Icons "database-share" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DatabaseShare = icon("DatabaseShare", "database-share", {
  nodes: [
    ["path", { d: "M4 6c0 1.657 3.582 3 8 3s8 -1.343 8 -3s-3.582 -3 -8 -3s-8 1.343 -8 3" }],
    ["path", { d: "M4 6v6c0 1.657 3.582 3 8 3c.361 0 .716 -.009 1.065 -.026" }],
    ["path", { d: "M20 13v-7" }],
    ["path", { d: "M4 12v6c0 1.657 3.582 3 8 3" }],
    ["path", { d: "M16 22l5 -5" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 2 }],
    ["path", { d: "M21 21.5v-4.5h-4.5" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10.63 4L13.38 4L13.5 4.13L14.38 4.13L14.5 4.25L15.25 4.25L15.88 4.5L16.38 4.5L18.25 5.25L18.75 5.63L18.88 6.13L18.25 6.75L17.5 7.13L15.25 7.75L13.5 7.88L13.38 8L10.63 8L10.5 7.88L9.63 7.88L9.5 7.75L8.75 7.75L8.13 7.5L7.63 7.5L6.5 7.13L5.25 6.38L5.13 6.13L5.25 5.63L6.5 4.88L7.63 4.5L8.13 4.5L8.75 4.25L9.5 4.25L9.63 4.13L10.5 4.13Z",
      },
    ],
    ["path", { d: "M4 6c0 1.657 3.582 3 8 3s8 -1.343 8 -3s-3.582 -3 -8 -3s-8 1.343 -8 3", fill: "none" }],
    ["path", { d: "M4.47 6.98L4.81 7.3" }, undefined, "cut"],
    ["path", { d: "M19.19 7.3L19.53 6.98" }, undefined, "cut"],
    ["path", { d: "M4 6v6c0 1.657 3.582 3 8 3c.361 0 .716 -.009 1.065 -.026", fill: "none" }],
    ["path", { d: "M20 13v-7", fill: "none" }],
    ["path", { d: "M4 12v6c0 1.657 3.582 3 8 3", fill: "none" }],
    ["path", { d: "M16 22l5 -5", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 2 }],
    ["path", { d: "M21 21.5v-4.5h-4.5", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: -1, a: 2 }],
  ],
});
