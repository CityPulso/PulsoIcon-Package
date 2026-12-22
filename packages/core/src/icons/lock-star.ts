import { icon } from "../icon.js";

// Adapted from Tabler Icons "lock-star" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LockStar = icon("LockStar", "lock-star", {
  nodes: [
    ["path", { d: "M11 21h-4a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h9" }],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }],
    [
      "path",
      {
        d: "M17.8 20.817l-2.172 1.138a.392 .392 0 0 1 -.568 -.41l.415 -2.411l-1.757 -1.707a.389 .389 0 0 1 .217 -.665l2.428 -.352l1.086 -2.193a.392 .392 0 0 1 .702 0l1.086 2.193l2.428 .352a.39 .39 0 0 1 .217 .665l-1.757 1.707l.414 2.41a.39 .39 0 0 1 -.567 .411l-2.172 -1.138",
      },
      { r: "twinkle", o: [18, 18.4] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.88 12L9.75 12L10.63 12.38L10.5 12.75L10.5 20L6.88 20L6.5 19.88L6.13 19.5L6 19.13L6 12.88L6.13 12.5L6.5 12.13Z" }],
    ["path", { d: "M11 21h-4a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h9", fill: "none" }],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }, undefined, "line"],
    [
      "path",
      {
        d: "M17.8 20.817l-2.172 1.138a.392 .392 0 0 1 -.568 -.41l.415 -2.411l-1.757 -1.707a.389 .389 0 0 1 .217 -.665l2.428 -.352l1.086 -2.193a.392 .392 0 0 1 .702 0l1.086 2.193l2.428 .352a.39 .39 0 0 1 .217 .665l-1.757 1.707l.414 2.41a.39 .39 0 0 1 -.567 .411l-2.172 -1.138",
      },
      { r: "twinkle", o: [18, 18.4] },
    ],
  ],
});
