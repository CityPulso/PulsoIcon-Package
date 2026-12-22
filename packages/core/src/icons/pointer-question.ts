import { icon } from "../icon.js";

// Adapted from Tabler Icons "pointer-question" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PointerQuestion = icon("PointerQuestion", "pointer-question", {
  nodes: [
    ["path", { d: "M15.062 12.506l-.284 -.284l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l1.278 1.278" }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.3, o: [19, 22] }],
    ["path", { d: "M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" }, { r: "draw", d: 0.05 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.5 5.5L6.63 5.88L7 5.88L7.88 6.25L8.25 6.25L8.75 6.5L9.63 6.63L11.38 7.25L12.25 7.38L12.63 7.63L14.88 8.13L15.25 8.38L16.13 8.5L17.5 9L17.25 9.38L14.38 11.25L13.75 12L13.88 12.75L14.5 13.38L14.38 15.63L12.75 13.88L12 13.75L11.25 14.38L9.38 17.25L9 17.5L8.75 17L8.38 15.25L8.13 14.75L8.13 14.38L7.88 14L7.38 11.75L6.88 10.5L6.38 8.25L6.13 7.88L6.13 7.5Z",
      },
    ],
    ["path", { d: "M15.062 12.506l-.284 -.284l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l1.278 1.278", fill: "none" }],
    ["path", { d: "M19 22v.01", fill: "none" }, { r: "pop", d: 0.3, o: [19, 22] }],
    ["path", { d: "M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483", fill: "none" }, { r: "draw", d: 0.05 }],
  ],
});
