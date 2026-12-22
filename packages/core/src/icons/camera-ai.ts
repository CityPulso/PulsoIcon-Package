import { icon } from "../icon.js";

// Adapted from Tabler Icons "camera-ai" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CameraAi = icon("CameraAi", "camera-ai", {
  nodes: [
    ["path", { d: "M10 20h-5a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v2" }],
    ["path", { d: "M14.362 11.15a3 3 0 1 0 -4.144 4.263" }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4" }, { r: "draw", o: [16, 19] }],
    ["path", { d: "M14 19h4" }, { r: "draw", d: 0.15, o: [16, 19] }],
    ["path", { d: "M21 15v6" }, { r: "draw", d: 0.25, o: [21, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9 5L15 5L15.13 6L15.63 6.88L16.13 7.38L17.38 8L19.13 8L19.5 8.13L19.88 8.5L20 8.88L20 11.25L20.63 11.88L15 11.88L15.38 11.38L15.25 10.63L14 9.5L12.5 9L10.88 9.13L9.5 9.88L8.88 10.5L8.13 11.75L8 13.63L8.5 15L9.63 16.25L10.5 16.38L10.88 16.13L10.88 19.63L10.25 19L4.88 19L4.5 18.88L4.13 18.5L4 18.13L4 8.88L4.13 8.5L4.5 8.13L4.88 8L6.63 8L7.88 7.38L8.38 6.88L8.88 6Z",
      },
    ],
    ["path", { d: "M11.38 11.13L12.63 11.13L13 11.25L13.63 11.88L12.38 12L11.88 12.25L11.25 12.88L11 13.38L10.88 14.63L10.38 14.13L10 13.13L10.13 13L10.13 12.38L10.38 11.88Z" }],
    ["path", { d: "M10 20h-5a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v2", fill: "none" }],
    ["path", { d: "M14.362 11.15a3 3 0 1 0 -4.144 4.263" }, undefined, "cut"],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4", fill: "none" }, { r: "draw", o: [16, 19] }],
    ["path", { d: "M14 19h4", fill: "none" }, { r: "draw", d: 0.15, o: [16, 19] }],
    ["path", { d: "M21 15v6", fill: "none" }, { r: "draw", d: 0.25, o: [21, 18] }],
  ],
});
