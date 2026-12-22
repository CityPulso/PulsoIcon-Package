import { icon } from "../icon.js";

// Adapted from Tabler Icons "lock-down" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LockDown = icon("LockDown", "lock-down", {
  nodes: [
    ["path", { d: "M12.5 21h-5.5a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h10a2 2 0 0 1 1.74 1.015" }],
    ["path", { d: "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }],
    ["path", { d: "M19 16v6" }, { r: "slide", y: 1, a: 2 }],
    ["path", { d: "M22 19l-3 3l-3 -3" }, { r: "slide", y: 1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.88 12L15.88 12L15.88 12.88L14.38 13L13.88 13.25L13.25 13.88L13.13 14.25L12.88 14.25L12.5 14L11.5 14L10.75 14.38L10.38 14.75L10 15.5L10 16.5L10.38 17.25L10.75 17.63L11.5 18L12.5 18L12.88 17.75L12.88 20.13L12.75 20L6.88 20L6.5 19.88L6.13 19.5L6 19.13L6 12.88L6.13 12.5L6.5 12.13Z",
      },
    ],
    ["path", { d: "M12.5 21h-5.5a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h10a2 2 0 0 1 1.74 1.015", fill: "none" }],
    ["path", { d: "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }, undefined, "cut"],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }, undefined, "line"],
    ["path", { d: "M19 16v6", fill: "none" }, { r: "slide", y: 1, a: 2 }],
    ["path", { d: "M22 19l-3 3l-3 -3", fill: "none" }, { r: "slide", y: 1, a: 2 }],
  ],
});
