import { icon } from "../icon.js";

// Adapted from Tabler Icons "clock-x" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ClockX = icon("ClockX", "clock-x", {
  nodes: [
    ["path", { d: "M20.926 13.15a9 9 0 1 0 -7.835 7.784" }],
    ["path", { d: "M12 7v5l2 2" }, { r: "spin", a: 360, o: [12, 12] }],
    ["path", { d: "M22 22l-5 -5" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M17 22l5 -5" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10.5 4.25L11.5 4.25L11.63 4.38L12.38 4.38L12.5 4.5L13.25 4.5L13.38 4.63L15.5 4.88L17 6.25L19 8.25L19.13 9.38L19.38 10.13L19.38 10.75L19.5 10.88L19.5 11.38L19.88 12.75L19.88 13.38L20.25 13.88L16 13.88L15.88 14L15.38 14L15 14.25L14.88 13.5L13 11.63L13 6.75L12.25 6L11.5 6.13L11 6.75L11 12.25L13.5 14.88L14.25 15L14 15.38L14 15.88L13.88 16L13.88 20.25L13.38 19.88L12.75 19.88L11.38 19.5L10.75 19.5L10.63 19.38L8.25 19L4.88 15.5L4.63 13.38L4.5 13.25L4.5 12.5L4.38 12.38L4.38 11.63L4.25 11.5L4.25 10.75L4.13 10.63L5.38 8.5L5.63 7.75L5.88 7.5L6.38 6.38Z",
      },
    ],
    ["path", { d: "M20.926 13.15a9 9 0 1 0 -7.835 7.784", fill: "none" }],
    ["path", { d: "M12 7v5l2 2" }, { r: "spin", a: 360, o: [12, 12] }, "cut"],
    ["path", { d: "M22 22l-5 -5", fill: "none" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M17 22l5 -5", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
