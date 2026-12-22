import { icon } from "../icon.js";

// Adapted from Tabler Icons "moon-waning-crescent" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MoonWaningCrescent = icon("MoonWaningCrescent", "moon-waning-crescent", {
  nodes: [
    ["path", { d: "M13.76 3.17a9 9 0 1 0 0 17.66" }],
    ["path", { d: "M12 21a4.5 9 0 0 1 0 -18" }, { r: "draw" }],
    ["path", { d: "M17 4.52a9 9 0 0 1 2.48 2.48" }, { r: "fade" }],
    ["path", { d: "M20.83 10.24a9 9 0 0 1 0 3.52" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M19.48 17a9 9 0 0 1 -2.48 2.48" }, { r: "fade", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.75 5.38L7.88 5.38L7.38 6.5L7.25 7.25L6.75 8.63L6.75 9.75L6.63 9.88L6.63 11L6.5 11.13L6.5 12.88L6.63 13L6.75 15.38L7.25 16.75L7.38 17.5L7.88 18.63L7.13 18.25L6.63 17.75L4.88 15.5L4.5 14.13L4.5 13.63L4.13 12.5L4.13 11.5L4.25 11.38L4.88 8.5L6.63 6.25Z",
      },
    ],
    ["path", { d: "M13.76 3.17a9 9 0 1 0 0 17.66", fill: "none" }],
    ["path", { d: "M12 21a4.5 9 0 0 1 0 -18", fill: "none" }, { r: "draw" }],
    ["path", { d: "M17 4.52a9 9 0 0 1 2.48 2.48", fill: "none" }, { r: "fade" }],
    ["path", { d: "M20.83 10.24a9 9 0 0 1 0 3.52", fill: "none" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M19.48 17a9 9 0 0 1 -2.48 2.48", fill: "none" }, { r: "fade", d: 0.2 }],
  ],
});
