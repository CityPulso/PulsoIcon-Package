import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-code" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashCode = icon("CashCode", "cash-code", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M9 19h-1c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v2.535" }],
    ["path", { d: "M14.823 12.176c-.251 -.113 -.529 -.176 -.823 -.176c-1.105 0 -2 .895 -2 2c0 .108 .009 .215 .025 .319" }],
    ["path", { d: "M20 21l2 -2l-2 -2" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M17 17l-2 2l2 2" }, { r: "slide", x: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6L16 6L16 8L7.5 8L6.75 8.38L6.38 8.75L6 9.5L6 14L4 14Z" }],
    [
      "path",
      {
        d: "M8 10L16.88 10L16.88 13.88L15.13 13.88L15.13 13.13L15.88 12.38L15.88 11.88L15.38 11.25L14.63 11L13.38 11L12.25 11.5L11.5 12.25L11 13.38L11 14.63L11.5 15.25L12 15.38L12 15.88L11.88 16L11.88 18.88L10 18.88L9.88 18.5L9.25 18L8 18Z",
      },
    ],
    ["path", { d: "M17.25 10L20 10L20 12.75L20.5 13.38L20.88 13.5L20.88 13.88L17.25 13.88Z" }],
    ["path", { d: "M13.88 13L14.75 13.13L14.75 13.88L13.38 14L13 14.25L13.13 13.5L13.5 13.13Z" }],
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3", fill: "none" }],
    ["path", { d: "M9 19h-1c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v2.535", fill: "none" }],
    ["path", { d: "M7 15L7 10L7.08 9.61L7.44 9.17L8 9L17 9" }, undefined, "cut"],
    ["path", { d: "M14.823 12.176c-.251 -.113 -.529 -.176 -.823 -.176c-1.105 0 -2 .895 -2 2c0 .108 .009 .215 .025 .319" }, undefined, "cut"],
    ["path", { d: "M20 21l2 -2l-2 -2", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M17 17l-2 2l2 2", fill: "none" }, { r: "slide", x: -1, a: 1.5 }],
  ],
});
