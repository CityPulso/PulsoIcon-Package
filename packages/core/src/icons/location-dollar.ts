import { icon } from "../icon.js";

// Adapted from Tabler Icons "location-dollar" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LocationDollar = icon("LocationDollar", "location-dollar", {
  nodes: [
    ["path", { d: "M13.08 20.162l-3.08 -6.162l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-2.55 7.063" }],
    ["path", { d: "M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 21v1m0 -8v1" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M19 4.75L19.25 4.75L19.25 5L19 5.38L18.75 6.38L18.5 6.75L18.13 8.13L17.5 9.63L17.5 10.38L17.88 10.88L16 10.88L15.88 11L15.38 11L14.88 11.25L14.25 11.88L14 12.38L14 12.88L13.88 13L13.88 19.5L10.88 13.5L9.88 12.75L9.13 12.5L8.88 12.25L8.13 12L7.88 11.75L7.13 11.5L6.88 11.25L6.13 11L5.38 10.5L5.13 10.5L4.5 10.13L4.5 10L5.88 9.63L6.25 9.38L7.63 9L8.25 8.63L9.25 8.38L9.63 8.13L16.63 5.75L17.25 5.38L18.25 5.13Z",
      },
    ],
    ["path", { d: "M13.08 20.162l-3.08 -6.162l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-2.55 7.063", fill: "none" }],
    ["path", { d: "M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 21v 1", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 14v 1", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
