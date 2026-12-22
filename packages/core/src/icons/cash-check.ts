import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-check" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashCheck = icon("CashCheck", "cash-check", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M11.003 19h-3.003c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v3.001" }],
    ["path", { d: "M15.695 15.062c.193 -.308 .305 -.672 .305 -1.062c0 -1.105 -.895 -2 -2 -2c-1.105 0 -2 .895 -2 2c0 .675 .334 1.271 .846 1.634" }],
    ["path", { d: "M15 19l2 2l4 -4" }, { r: "draw" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6L16 6L16 8L7.5 8L6.75 8.38L6.38 8.75L6 9.5L6 14L4 14Z" }],
    [
      "path",
      {
        d: "M8 10L16.88 10L16.88 13.25L16.5 12.25L15.75 11.5L14.63 11L13.38 11L13 11.13L12.25 11.5L11.5 12.25L11 13.38L11 14.75L11.25 15.38L11.88 16.13L11.88 18.63L11.25 18L8 18Z",
      },
    ],
    ["path", { d: "M17.25 10L20 10L20 13.25L20.63 13.88L17.25 13.88Z" }],
    ["path", { d: "M13.88 13L14.5 13.13L14.88 13.5L15 13.88L14 13.88L13.88 14L13.38 14L13 14.25L13.13 13.5L13.5 13.13Z" }],
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3", fill: "none" }],
    ["path", { d: "M11.003 19h-3.003c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v3.001", fill: "none" }],
    ["path", { d: "M7 15L7 10L7.08 9.61L7.44 9.17L8 9L17 9" }, undefined, "cut"],
    ["path", { d: "M15.695 15.062c.193 -.308 .305 -.672 .305 -1.062c0 -1.105 -.895 -2 -2 -2c-1.105 0 -2 .895 -2 2c0 .675 .334 1.271 .846 1.634" }, undefined, "cut"],
    ["path", { d: "M15 19l2 2l4 -4", fill: "none" }, { r: "draw" }],
  ],
});
