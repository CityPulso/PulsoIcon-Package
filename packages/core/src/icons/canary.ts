import { icon } from "../icon.js";

// Adapted from Tabler Icons "canary" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Canary = icon("Canary", "canary", {
  nodes: [
    ["path", { d: "M12 20v-2" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M15 8.01v.01" }, { r: "float" }],
    ["path", { d: "M3 17l8 -8v-1a4 4 0 1 1 8 0h2l-2 2v1a7 7 0 0 1 -13.215 3.223" }, { r: "float" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M15 5L15.13 5.13L16.13 5.25L17.13 5.88L17.75 6.88L18 8.25L18.63 8.88L18 9.75L18 11.13L17.88 11.25L17.63 13L16.75 14.63L16 15.38L15.25 16L13.63 16.75L13.25 16.75L13.13 16.88L11.63 16.88L11.5 17L9.38 16.38L7.88 15.38L7.13 14.25L11.88 9.5L12.25 6.88L12.88 5.88L13.88 5.25L14.88 5.13Z",
      },
      { r: "float" },
    ],
    ["path", { d: "M12 20v-2", fill: "none" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M15 8.01v.01" }, { r: "float" }, "cut"],
    ["path", { d: "M3 17l8 -8v-1a4 4 0 1 1 8 0h2l-2 2v1a7 7 0 0 1 -13.215 3.223", fill: "none" }, { r: "float" }],
  ],
});
