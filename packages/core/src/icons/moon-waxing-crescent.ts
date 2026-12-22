import { icon } from "../icon.js";

// Adapted from Tabler Icons "moon-waxing-crescent" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MoonWaxingCrescent = icon("MoonWaxingCrescent", "moon-waxing-crescent", {
  nodes: [
    ["path", { d: "M10.24 3.17a9 9 0 1 1 0 17.66" }],
    ["path", { d: "M12 21a4.5 9 0 0 0 0 -18" }, { r: "draw" }],
    ["path", { d: "M7 19.48a9 9 0 0 1 -2.48 -2.48" }, { r: "fade" }],
    ["path", { d: "M3.17 13.76a9 9 0 0 1 0 -3.52" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M4.52 7a9 9 0 0 1 2.48 -2.48" }, { r: "fade", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M16.13 5.38L16.88 5.75L17.38 6.25L19.13 8.5L19.5 9.88L19.5 10.38L19.88 11.5L19.88 12.5L19.75 12.63L19.13 15.5L17.38 17.75L16.25 18.63L16.13 18.63L16.63 17.5L16.75 16.75L17.25 15.38L17.25 14.25L17.38 14.13L17.38 13L17.5 12.88L17.5 11.13L17.38 11L17.25 8.63L16.75 7.25L16.63 6.5Z",
      },
    ],
    ["path", { d: "M10.24 3.17a9 9 0 1 1 0 17.66", fill: "none" }],
    ["path", { d: "M12 21a4.5 9 0 0 0 0 -18", fill: "none" }, { r: "draw" }],
    ["path", { d: "M7 19.48a9 9 0 0 1 -2.48 -2.48", fill: "none" }, { r: "fade" }],
    ["path", { d: "M3.17 13.76a9 9 0 0 1 0 -3.52", fill: "none" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M4.52 7a9 9 0 0 1 2.48 -2.48", fill: "none" }, { r: "fade", d: 0.2 }],
  ],
});
