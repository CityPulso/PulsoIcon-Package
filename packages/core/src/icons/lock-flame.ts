import { icon } from "../icon.js";

// Adapted from Tabler Icons "lock-flame" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LockFlame = icon("LockFlame", "lock-flame", {
  nodes: [
    ["path", { d: "M10.361 21h-3.361c-1.105 0 -2 -.895 -2 -2v-6c0 -1.105 .895 -2 2 -2h7.54" }],
    ["path", { d: "M8 11v-4c0 -2.209 1.791 -4 4 -4c2.209 0 4 1.791 4 4v2.537" }],
    [
      "path",
      {
        d: "M15.5 16q 2.5 1.5 2.5 -1v-2c0 0 4 1.06 4 5c0 1.664 -.649 3.338 -2 4v-.25c0 -.957 -1.053 -1.75 -2 -1.75c-.947 0 -2 .793 -2 1.75v.25c-1.351 -.662 -2 -2 -2 -3.5c0 -1.5 1.5 -2.5 1.5 -2.5",
      },
      { r: "sway", a: 5, o: [18, 22] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.88 12L10.88 12L10.88 20.13L10.63 20L6.88 20L6.5 19.88L6.13 19.5L6 19.13L6 12.88L6.13 12.5L6.5 12.13Z" }],
    ["path", { d: "M10.361 21h-3.361c-1.105 0 -2 -.895 -2 -2v-6c0 -1.105 .895 -2 2 -2h7.54", fill: "none" }],
    ["path", { d: "M8 11v-4c0 -2.209 1.791 -4 4 -4c2.209 0 4 1.791 4 4v2.537" }, undefined, "line"],
    [
      "path",
      {
        d: "M15.5 16q 2.5 1.5 2.5 -1v-2c0 0 4 1.06 4 5c0 1.664 -.649 3.338 -2 4v-.25c0 -.957 -1.053 -1.75 -2 -1.75c-.947 0 -2 .793 -2 1.75v.25c-1.351 -.662 -2 -2 -2 -3.5c0 -1.5 1.5 -2.5 1.5 -2.5",
      },
      { r: "sway", a: 5, o: [18, 22] },
    ],
  ],
});
