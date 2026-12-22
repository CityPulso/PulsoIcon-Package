import { icon } from "../icon.js";

// Adapted from Tabler Icons "pointer-pause" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PointerPause = icon("PointerPause", "pointer-pause", {
  nodes: [
    ["path", { d: "M15.72 13.163l-.942 -.941l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l.969 .969" }],
    ["path", { d: "M17 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.5 5.5L6.63 5.88L7 5.88L7.88 6.25L8.25 6.25L8.75 6.5L9.63 6.63L11.38 7.25L12.25 7.38L12.63 7.63L14.88 8.13L15.25 8.38L17.38 8.88L17.5 9.13L17.25 9.38L16 10.13L15.25 10.75L14.88 10.88L13.75 12L13.88 12.75L15.25 14.13L14.88 14.25L14.25 14.88L14.13 15.25L12.75 13.88L12.5 13.75L11.75 13.88L10.88 14.88L9.38 17.25L9 17.5L8.75 17L8.38 15.25L8.13 14.75L8.13 14.38L7.88 14L7.38 11.75L6.88 10.5L6.38 8.25L6.13 7.88L6.13 7.5Z",
      },
    ],
    ["path", { d: "M15.72 13.163l-.942 -.941l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l.969 .969", fill: "none" }],
    ["path", { d: "M17 17v5", fill: "none" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5", fill: "none" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
});
