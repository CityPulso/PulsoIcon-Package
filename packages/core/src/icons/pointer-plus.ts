import { icon } from "../icon.js";

// Adapted from Tabler Icons "pointer-plus" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PointerPlus = icon("PointerPlus", "pointer-plus", {
  nodes: [
    ["path", { d: "M15.941 13.385l-1.163 -1.163l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l1.23 1.23" }],
    ["path", { d: "M16 19h6" }, { r: "pop", o: [19, 19] }],
    ["path", { d: "M19 16v6" }, { r: "pop", o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.5 5.5L6.63 5.88L7 5.88L7.88 6.25L8.25 6.25L8.75 6.5L9.63 6.63L11.38 7.25L12.25 7.38L12.63 7.63L14.88 8.13L15.25 8.38L17 8.75L17.38 8.88L17.5 9.13L16.38 10L16 10.13L15.63 10.5L14.38 11.25L13.75 12L13.75 12.5L14.25 13.13L13.88 13.25L13.25 13.88L13.13 14.25L12.5 13.75L11.75 13.88L10.88 14.88L9.38 17.25L9 17.5L8.75 17L8.38 15.25L8.13 14.75L8.13 14.38L7.88 14L7.38 11.75L6.88 10.5L6.38 8.25L6.13 7.88L6.13 7.5Z",
      },
    ],
    ["path", { d: "M15.941 13.385l-1.163 -1.163l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l1.23 1.23", fill: "none" }],
    ["path", { d: "M16 19h6", fill: "none" }, { r: "pop", o: [19, 19] }],
    ["path", { d: "M19 16v6", fill: "none" }, { r: "pop", o: [19, 19] }],
  ],
});
