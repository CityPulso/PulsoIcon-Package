import { icon } from "../icon.js";

// Adapted from Tabler Icons "navigation-question" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const NavigationQuestion = icon("NavigationQuestion", "navigation-question", {
  nodes: [
    ["path", { d: "M16.081 11.847l-4.081 -8.847l-7.97 17.275c-.07 .2 -.017 .424 .135 .572c.15 .148 .374 .193 .57 .116l7.265 -2.463c1.35 .458 2.362 .8 3.037 1.03" }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.4, o: [19, 22] }],
    ["path", { d: "M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 5.38L12.25 6.13L12.63 6.63L12.88 7.5L13.25 8L13.25 8.25L13.88 9.38L14.5 11L15.25 12.38L14.75 12.88L14.5 13.38L14.5 14L14.38 14.13L14.38 18.25L12.38 17.5L11.63 17.5L5.5 19.63L5.5 19.38L6.38 17.75L6.38 17.5L7 16.38L7.63 14.75L8 14.25L8 14L8.63 12.88L8.63 12.63L10.13 9.63L10.13 9.38L10.75 8.25L11.38 6.63L11.75 6.13Z",
      },
    ],
    ["path", { d: "M16.081 11.847l-4.081 -8.847l-7.97 17.275c-.07 .2 -.017 .424 .135 .572c.15 .148 .374 .193 .57 .116l7.265 -2.463c1.35 .458 2.362 .8 3.037 1.03", fill: "none" }],
    ["path", { d: "M19 22v.01", fill: "none" }, { r: "pop", d: 0.4, o: [19, 22] }],
    ["path", { d: "M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
