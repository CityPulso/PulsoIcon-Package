import { icon } from "../icon.js";

// Adapted from Tabler Icons "clock-24" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Clock24 = icon("Clock24", "clock-24", {
  nodes: [
    ["path", { d: "M3 12a9 9 0 0 0 5.998 8.485m12.002 -8.485a9 9 0 1 0 -18 0" }],
    ["path", { d: "M12 7v5" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M12 15h2a1 1 0 0 1 1 1v1a1 1 0 0 1 -1 1h-1a1 1 0 0 0 -1 1v1a1 1 0 0 0 1 1h2" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M18 15v2a1 1 0 0 0 1 1h1" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M21 15v6" }, { r: "draw", d: 0.3 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4L12.13 4.13L15 4.63L16.25 5.38L17 6L17.38 6.13L17.88 6.63L18 7L18.63 7.75L19.38 9L19.88 11.88L13 11.88L13 6.75L12.25 6L11.5 6.13L11 6.75L11 11.88L9.88 12.25L9.25 12.88L9 13.38L9 13.88L8.88 14L8.88 19.25L8.63 19.25L7 18.25L5.88 17.13L5.13 16.13L4.63 15.13L4.63 14.88L4.38 14.5L4.38 14L4.13 13.5L4.13 12.63L4 12.5L4.5 9.5L4.63 9.38L4.63 9L5.13 8.13L5.75 7.38L6.13 6.63L6.63 6.13L7 6L7.75 5.38L9 4.63L11.88 4.13Z",
      },
    ],
    ["path", { d: "M3 12a9 9 0 0 0 5.998 8.485m12.002 -8.485a9 9 0 1 0 -18 0", fill: "none" }],
    ["path", { d: "M12 7v5" }, { r: "spin", o: [12, 12] }, "cut"],
    ["path", { d: "M12 15h2a1 1 0 0 1 1 1v1a1 1 0 0 1 -1 1h-1a1 1 0 0 0 -1 1v1a1 1 0 0 0 1 1h2", fill: "none" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M18 15v2a1 1 0 0 0 1 1h1", fill: "none" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M21 15v6", fill: "none" }, { r: "draw", d: 0.3 }],
  ],
});
