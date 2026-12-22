import { icon } from "../icon.js";

// Adapted from Tabler Icons "pipeline" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Pipeline = icon("Pipeline", "pipeline", {
  nodes: [
    ["path", { d: "M3 4h8" }, { r: "slide", d: 0, x: 0, y: -1, a: 1, o: [7, 4] }],
    ["path", { d: "M4 4v5a6 6 0 0 0 6 6h3a1 1 0 0 1 1 1v4" }, { r: "draw", d: 0.0 }],
    ["path", { d: "M10 4v4a1 1 0 0 0 1 1h3a6 6 0 0 1 6 6v5" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M13 20h8" }, { r: "slide", d: 0.3, x: 0, y: 1, a: 1, o: [17, 20] }],
    ["path", { d: "M12 9v6" }, { r: "draw", d: 0.3 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M5 5L9 5L9 8.5L9.38 9.25L9.75 9.63L10.5 10L11 10L11 14L9.63 14L9.5 13.88L8.88 13.88L8.13 13.63L7 13L6 12L5.38 10.88L5.13 10.13L5.13 9.5L5 9.38Z" },
      { r: "draw", d: 0 },
    ],
    [
      "path",
      {
        d: "M13 10L14.38 10L14.5 10.13L15.13 10.13L15.88 10.38L17 11L18 12L18.63 13.13L18.88 13.88L18.88 14.5L19 14.63L19 19L15 19L15 15.5L14.63 14.75L14.25 14.38L13.5 14L13 14Z",
      },
      { r: "draw", d: 0.15 },
    ],
    ["path", { d: "M3 4h8", fill: "none" }, { r: "slide", d: 0, x: 0, y: -1, a: 1, o: [7, 4] }],
    ["path", { d: "M4 4v5a6 6 0 0 0 6 6h3a1 1 0 0 1 1 1v4", fill: "none" }, { r: "draw", d: 0 }],
    ["path", { d: "M10 4v4a1 1 0 0 0 1 1h3a6 6 0 0 1 6 6v5", fill: "none" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M13 20h8", fill: "none" }, { r: "slide", d: 0.3, x: 0, y: 1, a: 1, o: [17, 20] }],
    ["path", { d: "M12 9v6", fill: "none" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M12 9.5L12 14.5" }, { r: "draw", d: 0.3 }, "cut"],
  ],
});
