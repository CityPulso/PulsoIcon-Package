import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-move-back" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashMoveBack = icon("CashMoveBack", "cash-move-back", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M12 19h-4a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v2.5" }],
    ["path", { d: "M15.914 13.417a2 2 0 1 0 -2.447 2.511" }],
    ["path", { d: "M16 19h6" }, { r: "slide", x: -1, a: 2 }],
    ["path", { d: "M19 16l-3 3l3 3" }, { r: "slide", x: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6L16 6L16 8L7.5 8L6.75 8.38L6.38 8.75L6 9.5L6 14L4 14Z" }],
    [
      "path",
      {
        d: "M8 10L16.88 10L16.88 12.88L16.63 12.75L16.5 12.38L15.88 11.63L14.75 11L14 11L13.88 11.13L13.13 11.13L12.13 11.63L11.13 13L11.13 15L11.75 16L12.13 16.38L12.88 16.75L12.88 18.63L12.25 18L8 18Z",
      },
    ],
    ["path", { d: "M17.25 10L20 10L20 12.75L20.13 12.88L17.25 12.88Z" }],
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3", fill: "none" }],
    ["path", { d: "M12 19h-4a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v2.5", fill: "none" }],
    ["path", { d: "M7 15L7 10L7.08 9.62L7.44 9.17L8 9L17 9" }, undefined, "cut"],
    ["path", { d: "M15.914 13.417a2 2 0 1 0 -2.447 2.511", fill: "none" }],
    ["path", { d: "M16 19h6", fill: "none" }, { r: "slide", x: -1, a: 2 }],
    ["path", { d: "M19 16l-3 3l3 3", fill: "none" }, { r: "slide", x: -1, a: 2 }],
  ],
});
