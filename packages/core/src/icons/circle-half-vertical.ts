import { icon } from "../icon.js";

// Adapted from Tabler Icons "circle-half-vertical" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircleHalfVertical = icon("CircleHalfVertical", "circle-half-vertical", {
  nodes: [
    ["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" }, { r: "fold", d: 0, o: [12, 12] }],
    ["path", { d: "M3 12h18" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4L12.13 4.13L15 4.63L16.25 5.38L17 6L17.38 6.13L17.88 6.63L18 7L18.63 7.75L19.38 9L19.75 11L4.25 11L4.63 9L5.38 7.75L6 7L6.13 6.63L6.63 6.13L7 6L7.75 5.38L9 4.63L11.88 4.13Z",
      },
      { r: "fold", d: 0, o: [12, 12] },
    ],
    [
      "path",
      {
        d: "M4.25 13L19.75 13L19.75 13.25L19.63 13.38L19.63 13.88L19.25 15.25L18 17L17.88 17.38L17.38 17.88L17 18L16.25 18.63L15 19.38L12.13 19.88L12 20L11.88 19.88L9 19.38L7.75 18.63L7 18L6.63 17.88L6.13 17.38L6 17L5.38 16.25L4.63 15Z",
      },
      { r: "fold", d: 0, o: [12, 12] },
    ],
    ["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", fill: "none" }, { r: "fold", d: 0, o: [12, 12] }],
    ["path", { d: "M3 12h18" }, undefined, "cut"],
  ],
});
