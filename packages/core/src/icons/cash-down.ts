import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-down" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashDown = icon("CashDown", "cash-down", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M12 19h-4c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v2.535" }],
    ["path", { d: "M15.922 13.445c-.241 -.835 -1.01 -1.445 -1.922 -1.445c-1.105 0 -2 .895 -2 2c0 .912 .611 1.682 1.445 1.922" }],
    ["path", { d: "M19 16v6" }, { r: "slide", y: 1, a: 2 }],
    ["path", { d: "M22 19l-3 3l-3 -3" }, { r: "slide", y: 1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6L16 6L16 8L7.5 8L6.75 8.38L6.38 8.75L6 9.5L6 14L4 14Z" }],
    [
      "path",
      {
        d: "M8 10L16.88 10L16.88 12.88L16.75 12.88L16.5 12.25L15.75 11.5L14.75 11L13.38 11L12.25 11.5L11.5 12.25L11.13 13L11 13.38L11 14.75L11.5 15.75L12.25 16.5L12.88 16.75L12.88 18.63L12.25 18L8 18Z",
      },
    ],
    ["path", { d: "M17.25 10L20 10L20 12.75L20.13 12.88L17.25 12.88Z" }],
    ["path", { d: "M13.88 13L14.25 13.13L13.88 13.25L13.25 13.88L13.13 14.25L13 14.13L13.13 13.5L13.5 13.13Z" }],
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3", fill: "none" }],
    ["path", { d: "M12 19h-4c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v2.535", fill: "none" }],
    ["path", { d: "M7 15L7 10L7.08 9.61L7.44 9.17L8 9L17 9" }, undefined, "cut"],
    ["path", { d: "M15.922 13.445c-.241 -.835 -1.01 -1.445 -1.922 -1.445c-1.105 0 -2 .895 -2 2c0 .912 .611 1.682 1.445 1.922" }, undefined, "cut"],
    ["path", { d: "M19 16v6", fill: "none" }, { r: "slide", y: 1, a: 2 }],
    ["path", { d: "M22 19l-3 3l-3 -3", fill: "none" }, { r: "slide", y: 1, a: 2 }],
  ],
});
