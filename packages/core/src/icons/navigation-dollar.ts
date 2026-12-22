import { icon } from "../icon.js";

// Adapted from Tabler Icons "navigation-dollar" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const NavigationDollar = icon("NavigationDollar", "navigation-dollar", {
  nodes: [
    ["path", { d: "M15.945 11.551l-3.945 -8.551l-7.97 17.275c-.07 .2 -.017 .424 .135 .572c.15 .148 .374 .193 .57 .116l7.265 -2.463l1.594 .54" }],
    ["path", { d: "M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 21v1m0 -8v1" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 5.38L14.75 11.38L14.25 11.88L13.88 13L13.88 18L12.38 17.5L11.63 17.5L5.5 19.63L5.5 19.38L6.38 17.75L6.38 17.5L7 16.38L7.63 14.75L8 14.25L8 14L8.63 12.88L8.63 12.63L10.13 9.63L10.13 9.38L10.75 8.25L11.38 6.63L11.75 6.13Z",
      },
    ],
    ["path", { d: "M15.945 11.551l-3.945 -8.551l-7.97 17.275c-.07 .2 -.017 .424 .135 .572c.15 .148 .374 .193 .57 .116l7.265 -2.463l1.594 .54", fill: "none" }],
    ["path", { d: "M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 21v 1", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 14v 1", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
