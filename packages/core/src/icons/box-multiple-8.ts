import { icon } from "../icon.js";

// Adapted from Tabler Icons "box-multiple-8" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BoxMultiple8 = icon("BoxMultiple8", "box-multiple-8", {
  text: true,
  nodes: [
    ["path", { d: "M7 5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -10" }],
    ["path", { d: "M12 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M12 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M17 17v2a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h2" }, { r: "slide", x: -1, y: 1, a: 1, o: [10, 14] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8.88 4L19.13 4L19.5 4.13L19.88 4.5L20 4.88L20 15.13L19.88 15.5L19.5 15.88L19.13 16L8.88 16L8.5 15.88L8.13 15.5L8 15.13L8 4.88L8.13 4.5L8.5 4.13Z" }],
    ["path", { d: "M14 7L14.63 7.25L15 8L14.75 8.63L14 9L13.38 8.75L13 8L13.25 7.38Z" }, { r: "draw", d: 0.15 }],
    [
      "path",
      { d: "M4.88 8L6 8L6 15.63L6.63 16.88L7.5 17.63L8.38 18L16 18L16 19.13L15.88 19.5L15.5 19.88L15.13 20L4.88 20L4.5 19.88L4.13 19.5L4 19.13L4 8.88L4.13 8.5L4.5 8.13Z" },
      { r: "slide", x: -1, y: 1, a: 1, o: [10, 14] },
    ],
    ["path", { d: "M14 11L14.63 11.25L15 12L14.75 12.63L14 13L13.38 12.75L13 12L13.25 11.38Z" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M7 5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -10", fill: "none" }],
    ["path", { d: "M17 17L9 17L8.23 16.85L7.59 16.41L7.15 15.77L7 15L7 7" }, undefined, "cut"],
    ["path", { d: "M12 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "draw", d: 0.15 }, "cut"],
    ["path", { d: "M12 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "draw", d: 0.25 }, "cut"],
    ["path", { d: "M17 17v2a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h2", fill: "none" }, { r: "slide", x: -1, y: 1, a: 1, o: [10, 14] }],
  ],
});
