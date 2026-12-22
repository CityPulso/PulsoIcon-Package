import { icon } from "../icon.js";

// Adapted from Tabler Icons "navigation-exclamation" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const NavigationExclamation = icon("NavigationExclamation", "navigation-exclamation", {
  nodes: [
    ["path", { d: "M16.535 12.832l-4.535 -9.832l-7.97 17.275c-.07 .2 -.017 .424 .135 .572c.15 .148 .374 .193 .57 .116l7.265 -2.463c1.38 .468 2.416 .82 3.107 1.053" }],
    ["path", { d: "M19 16v3" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.35, o: [19, 22] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 5.38L12.25 6.13L12.63 6.63L12.63 6.88L13.88 9.38L13.88 9.63L15.38 12.63L15.38 12.88L15.63 13.38L16.25 13.88L15.88 15L15.88 18.88L15.38 18.5L14.63 18.38L14.25 18.13L12.38 17.5L11.63 17.5L5.5 19.63L5.5 19.38L6.38 17.75L6.38 17.5L7 16.38L7.63 14.75L8 14.25L8 14L8.63 12.88L8.63 12.63L10.13 9.63L10.13 9.38L10.75 8.25L11.38 6.63L11.75 6.13Z",
      },
    ],
    [
      "path",
      { d: "M16.535 12.832l-4.535 -9.832l-7.97 17.275c-.07 .2 -.017 .424 .135 .572c.15 .148 .374 .193 .57 .116l7.265 -2.463c1.38 .468 2.416 .82 3.107 1.053", fill: "none" },
    ],
    ["path", { d: "M19 16v3", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 22v.01", fill: "none" }, { r: "pop", d: 0.35, o: [19, 22] }],
  ],
});
