import { icon } from "../icon.js";

// Adapted from Tabler Icons "thumb-down-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ThumbDownOff = icon("ThumbDownOff", "thumb-down-off", {
  nodes: [
    [
      "path",
      {
        d: "M7 13v-6m-3 -3a1 1 0 0 0 -1 1v7a1 1 0 0 0 1 1h3a4 4 0 0 1 4 4v1a2 2 0 1 0 4 0v-3m2 -2h1a2 2 0 0 0 2 -2l-1 -5c-.295 -1.26 -1.11 -2.076 -2 -2h-7c-.57 0 -1.102 .159 -1.556 .434",
      },
      { r: "slide", y: 1, a: 1.5, o: [12, 12] },
    ],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 5.38L6 7.38L6 12L4 12Z" }, { r: "slide", y: 1, a: 1.5, o: [12, 12] }],
    [
      "path",
      { d: "M8 9.38L14 15.38L14 18L13.63 18.75L13 19L12.25 18.63L12 18L12 16.25L11.88 16.13L11.88 15.63L11.25 14.25L10.75 13.63L9.75 12.75L8.75 12.25L8 12.13Z" },
      { r: "slide", y: 1, a: 1.5, o: [12, 12] },
    ],
    [
      "path",
      {
        d: "M7 13v-6m-3 -3a1 1 0 0 0 -1 1v7a1 1 0 0 0 1 1h3a4 4 0 0 1 4 4v1a2 2 0 1 0 4 0v-3m2 -2h1a2 2 0 0 0 2 -2l-1 -5c-.295 -1.26 -1.11 -2.076 -2 -2h-7c-.57 0 -1.102 .159 -1.556 .434",
        fill: "none",
      },
      { r: "slide", y: 1, a: 1.5, o: [12, 12] },
    ],
    ["path", { d: "M7 12.5L7 7.75" }, { r: "slide", y: 1, a: 1.5, o: [12, 12] }, "cut"],
    ["path", { d: "M15 16.75L15 15.75" }, { r: "slide", y: 1, a: 1.5, o: [12, 12] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
