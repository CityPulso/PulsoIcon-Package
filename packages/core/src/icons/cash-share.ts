import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-share" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashShare = icon("CashShare", "cash-share", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M13.035 19h-5.035c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v3" }],
    ["path", { d: "M15.769 13.067c-.335 -.634 -1.002 -1.067 -1.769 -1.067c-1.105 0 -2 .895 -2 2c0 .637 .298 1.205 .763 1.571" }],
    ["path", { d: "M16 22l5 -5" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
    ["path", { d: "M21 21.5v-4.5h-4.5" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6L16 6L16 8L7.5 8L6.75 8.38L6.38 8.75L6 9.5L6 14L4 14Z" }],
    [
      "path",
      {
        d: "M8 10L16.88 10L16.88 13.88L16.38 13.88L16.75 13.38L16.75 12.75L16.5 12.25L15.75 11.5L14.75 11L13.38 11L13 11.13L12.25 11.5L11.5 12.25L11 13.38L11 14.75L11.63 15.88L12.25 16.5L12.88 16.63L12.88 18L8 18Z",
      },
    ],
    ["path", { d: "M17.25 10L20 10L20 13.25L20.63 13.88L17.25 13.88Z" }],
    ["path", { d: "M13.88 13L14.5 13.13L15.13 13.88L14.38 14L13.88 14.25L13.38 14.75L13 14.25L13 13.88L13.13 13.5L13.5 13.13Z" }],
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3", fill: "none" }],
    ["path", { d: "M13.035 19h-5.035c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v3", fill: "none" }],
    ["path", { d: "M7 15L7 10L7.08 9.61L7.44 9.17L8 9L17 9" }, undefined, "cut"],
    ["path", { d: "M15.769 13.067c-.335 -.634 -1.002 -1.067 -1.769 -1.067c-1.105 0 -2 .895 -2 2c0 .637 .298 1.205 .763 1.571" }, undefined, "cut"],
    ["path", { d: "M16 22l5 -5", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
    ["path", { d: "M21 21.5v-4.5h-4.5", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
  ],
});
