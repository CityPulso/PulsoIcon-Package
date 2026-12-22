import { icon } from "../icon.js";

// Adapted from Tabler Icons "script" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Script = icon("Script", "script", {
  nodes: [["path", { d: "M17 20h-11a3 3 0 0 1 0 -6h11a3 3 0 0 0 0 6h1a3 3 0 0 0 3 -3v-11a2 2 0 0 0 -2 -2h-10a2 2 0 0 0 -2 2v8" }, { r: "draw" }]],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8.88 5L19.13 5L19.5 5.13L19.88 5.5L20 5.88L20 17.38L19.38 18.5L18.38 19L16.38 18.88L15.88 18.63L15.38 18.13L15.13 17.63L15.13 17.13L15 17L15.38 15.88L15.88 15.38L16.38 15.13L16.88 15.13L17.5 14.88L18 14.25L17.88 13.5L17.25 13L8 13L8 5.88L8.13 5.5L8.5 5.13Z",
      },
      { r: "draw" },
    ],
    ["path", { d: "M6 15L13.5 15L13 16.5L13 17.5L13.5 19L6 19L4.88 18.63L4.38 18.13L4.13 17.63L4.13 17.13L4 17L4.13 16.88L4.13 16.38L4.38 15.88L4.88 15.38Z" }, { r: "draw" }],
    ["path", { d: "M17 20h-11a3 3 0 0 1 0 -6h11a3 3 0 0 0 0 6h1a3 3 0 0 0 3 -3v-11a2 2 0 0 0 -2 -2h-10a2 2 0 0 0 -2 2v8", fill: "none" }, { r: "draw" }],
    ["path", { d: "M7 14L17 14L15.85 14.23L14.88 14.88L14.23 15.85L14 17L14.23 18.15L14.88 19.12L15.46 19.51" }, { r: "draw" }, "cut"],
  ],
});
