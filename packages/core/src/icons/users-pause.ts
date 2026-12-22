import { icon } from "../icon.js";

// Adapted from Tabler Icons "users-pause" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const UsersPause = icon("UsersPause", "users-pause", {
  nodes: [
    ["path", { d: "M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" }],
    ["path", { d: "M3 21v-2c0 -2.209 1.791 -4 4 -4h4c.823 0 1.589 .249 2.225 .675" }],
    ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75" }],
    ["path", { d: "M17 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9 4L9.13 4.13L10.13 4.25L11.13 4.88L11.75 5.88L11.88 6.88L12 7L11.88 7.13L11.75 8.13L11.13 9.13L10.13 9.75L9.13 9.88L9 10L8.88 9.88L7.88 9.75L6.88 9.13L6.25 8.13L6.13 7.13L6 7L6.13 6.88L6.25 5.88L6.88 4.88L7.88 4.25L8.88 4.13Z",
      },
    ],
    ["path", { d: "M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0", fill: "none" }],
    ["path", { d: "M3 21v-2c0 -2.209 1.791 -4 4 -4h4c.823 0 1.589 .249 2.225 .675", fill: "none" }],
    ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", fill: "none" }],
    ["path", { d: "M17 17v5", fill: "none" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5", fill: "none" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
});
