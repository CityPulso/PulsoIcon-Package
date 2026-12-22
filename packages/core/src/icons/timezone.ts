import { icon } from "../icon.js";

// Adapted from Tabler Icons "timezone" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Timezone = icon("Timezone", "timezone", {
  nodes: [
    ["path", { d: "M20.884 10.554a9 9 0 1 0 -10.337 10.328" }],
    ["path", { d: "M3.6 9h16.8" }, { r: "growX", d: 0.05, o: [12, 9] }],
    ["path", { d: "M3.6 15h6.9" }, { r: "growX", d: 0.1, o: [7, 15] }],
    ["path", { d: "M11.5 3a17 17 0 0 0 -1.502 14.954" }],
    ["path", { d: "M12.5 3a17 17 0 0 1 2.52 7.603" }],
    ["path", { d: "M14 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" }, { r: "pop", a: 0.15, o: [18, 18] }],
    ["path", { d: "M18 16.5v1.5l.5 .5" }, { r: "spin", d: 0.1, o: [18, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M11.88 4.38L12.13 4.38L12.5 5L12.5 5.25L13 6.13L13 6.5L13.25 6.88L13.5 8L10.5 8L10.75 6.88Z" }],
    ["path", { d: "M14.5 4.5L16.5 5.75L17.25 6.38L18 6.75L18.63 8L15.63 8L15.5 7.13L15.25 6.75L15.25 6.38L15 6L15 5.63Z" }],
    ["path", { d: "M9.25 4.75L9.38 4.75L9.38 5L8.88 6L8.38 8L5.5 8L6.38 6.38Z" }],
    ["path", { d: "M4.38 10L8 10L8 11.63L7.88 11.75L8 14L4.38 14L4.38 11.38L4.25 11.25L4.25 10.13Z" }],
    [
      "path",
      {
        d: "M18 15L18.13 15.13L19.13 15.25L20.13 15.88L20.75 16.88L20.88 17.88L21 18L20.88 18.13L20.75 19.13L20.13 20.13L19.13 20.75L18.13 20.88L18 21L17.88 20.88L16.88 20.75L15.88 20.13L15.25 19.13L15.13 18.13L15 18L15.13 17.88L15.25 16.88L15.88 15.88L16.88 15.25L17.88 15.13Z",
      },
      { r: "pop", a: 0.15, o: [18, 18] },
    ],
    ["path", { d: "M20.884 10.554a9 9 0 1 0 -10.337 10.328", fill: "none" }],
    ["path", { d: "M3.6 9h16.8", fill: "none" }, { r: "growX", d: 0.05, o: [12, 9] }],
    ["path", { d: "M4.34 9L9.04 9" }, { r: "growX", d: 0.05, o: [12, 9] }, "cut"],
    ["path", { d: "M3.6 15h6.9", fill: "none" }, { r: "growX", d: 0.1, o: [7, 15] }],
    ["path", { d: "M4.34 15L4.83 15" }, { r: "growX", d: 0.1, o: [7, 15] }, "cut"],
    ["path", { d: "M11.5 3a17 17 0 0 0 -1.502 14.954", fill: "none" }],
    ["path", { d: "M11.15 3.64L10.57 4.71L9.83 6.51L9.24 8.86" }, undefined, "cut"],
    ["path", { d: "M12.5 3a17 17 0 0 1 2.52 7.603" }, undefined, "line"],
    ["path", { d: "M14 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0", fill: "none" }, { r: "pop", a: 0.15, o: [18, 18] }],
    ["path", { d: "M18 16.5v1.5l.5 .5" }, { r: "spin", d: 0.1, o: [18, 18] }, "cut"],
  ],
});
