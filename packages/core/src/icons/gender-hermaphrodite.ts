import { icon } from "../icon.js";

// Adapted from Tabler Icons "gender-hermaphrodite" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const GenderHermaphrodite = icon("GenderHermaphrodite", "gender-hermaphrodite", {
  nodes: [
    ["path", { d: "M12 14v7" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M9 18h6" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M12 6a4 4 0 1 1 0 8a4 4 0 0 1 0 -8" }, { r: "pulse", o: [12, 10] }],
    ["path", { d: "M15 3a3 3 0 1 1 -6 0" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 7L12.13 7.13L13.13 7.25L14.13 7.88L14.75 8.88L14.88 9.88L15 10L14.88 10.13L14.75 11.13L14.13 12.13L13.13 12.75L12.13 12.88L12 13L11.88 12.88L10.88 12.75L9.88 12.13L9.25 11.13L9.13 10.13L9 10L9.13 9.88L9.25 8.88L9.88 7.88L10.88 7.25L11.88 7.13Z",
      },
      { r: "pulse", o: [12, 10] },
    ],
    ["path", { d: "M12 14v7" }, { r: "draw", d: 0.1 }, "line"],
    ["path", { d: "M9 18h6", fill: "none" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M12 6a4 4 0 1 1 0 8a4 4 0 0 1 0 -8", fill: "none" }, { r: "pulse", o: [12, 10] }],
    ["path", { d: "M13.09 6.22L13.53 6.3" }, { r: "pulse", o: [12, 10] }, "cut"],
    ["path", { d: "M12.22 13.96L11.78 13.96" }, { r: "pulse", o: [12, 10] }, "cut"],
    ["path", { d: "M10.47 6.3L10.91 6.22" }, { r: "pulse", o: [12, 10] }, "cut"],
    ["path", { d: "M15 3a3 3 0 1 1 -6 0", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
