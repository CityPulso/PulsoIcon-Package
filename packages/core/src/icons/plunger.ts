import { icon } from "../icon.js";

// Adapted from Tabler Icons "plunger" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Plunger = icon("Plunger", "plunger", {
  nodes: [
    ["path", { d: "M12.71 14.12l7.81 -7.82a2 2 0 0 0 -2.82 -2.82l-7.82 7.81" }, { r: "press", a: 0.1, o: [7.5, 16.5] }],
    ["path", { d: "M3.71 13.22l.7 -.71a5 5 0 0 1 7.08 0a5 5 0 0 1 0 7.08l-.71 .7" }, { r: "press", a: 0.1, o: [7.5, 16.5] }],
    ["path", { d: "M3 12.5l8.5 8.5" }, { r: "press", a: 0.1, o: [7.5, 16.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M19 4L19.5 4.13L19.88 4.5L20 4.88L19.88 5.5L12.75 12.5L11.5 11.13L18.5 4.13L18.88 4.13Z" }, { r: "press", a: 0.1, o: [7.5, 16.5] }],
    [
      "path",
      { d: "M7.13 12.13L8.75 12.13L9.25 12.38L9.63 12.38L10.25 12.75L11.25 13.75L11.63 14.38L11.63 14.75L11.88 15.25L11.88 16.88L11.38 18.13L10.75 18.88L5.13 13.25L5.88 12.63Z" },
      { r: "press", a: 0.1, o: [7.5, 16.5] },
    ],
    ["path", { d: "M12.71 14.12l7.81 -7.82a2 2 0 0 0 -2.82 -2.82l-7.82 7.81", fill: "none" }, { r: "press", a: 0.1, o: [7.5, 16.5] }],
    ["path", { d: "M3.71 13.22l.7 -.71a5 5 0 0 1 7.08 0a5 5 0 0 1 0 7.08l-.71 .7", fill: "none" }, { r: "press", a: 0.1, o: [7.5, 16.5] }],
    ["path", { d: "M9.87 11.42L10.73 11.89L11.49 12.51L12.11 13.27L12.58 14.13" }, { r: "press", a: 0.1, o: [7.5, 16.5] }, "cut"],
    ["path", { d: "M3 12.5l8.5 8.5", fill: "none" }, { r: "press", a: 0.1, o: [7.5, 16.5] }],
  ],
});
