import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-heart" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashHeart = icon("CashHeart", "cash-heart", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M10.25 19h-2.25a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v1.25" }],
    [
      "path",
      {
        d: "M18 22l3.35 -3.284a2.143 2.143 0 0 0 .005 -3.071a2.24 2.24 0 0 0 -3.129 -.006l-.224 .22l-.223 -.22a2.24 2.24 0 0 0 -3.128 -.006a2.143 2.143 0 0 0 -.006 3.071l3.355 3.296",
      },
      { r: "beat", o: [18, 18.5] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6L16 6L16 8L7.5 8L6.75 8.38L6.38 8.75L6 9.5L6 14L4 14Z" }],
    ["path", { d: "M8 10L16.88 10L16.88 11.88L13 11.88L12.88 12L12.38 12L11.88 12.25L11.25 12.88L10.88 14L10.88 14.88L8 14.88Z" }],
    ["path", { d: "M17.25 10L20 10L20 11.5L20.25 11.88L17.25 11.88Z" }],
    ["path", { d: "M8 15.25L10.88 15.25L10.88 18.25L10.5 18L8 18Z" }],
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3", fill: "none" }],
    ["path", { d: "M10.25 19h-2.25a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v1.25", fill: "none" }],
    ["path", { d: "M7 15L7 10L7.08 9.62L7.44 9.17L8 9L17 9" }, undefined, "cut"],
    [
      "path",
      {
        d: "M18 22l3.35 -3.284a2.143 2.143 0 0 0 .005 -3.071a2.24 2.24 0 0 0 -3.129 -.006l-.224 .22l-.223 -.22a2.24 2.24 0 0 0 -3.128 -.006a2.143 2.143 0 0 0 -.006 3.071l3.355 3.296",
      },
      { r: "beat", o: [18, 18.5] },
    ],
  ],
});
