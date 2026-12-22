import { icon } from "../icon.js";

// Adapted from Tabler Icons "layers-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LayersOff = icon("LayersOff", "layers-off", {
  nodes: [
    [
      "path",
      { d: "M8.59 4.581c.362 -.359 .86 -.581 1.41 -.581h8a2 2 0 0 1 2 2v8c0 .556 -.227 1.06 -.594 1.422m-3.406 .578h-6a2 2 0 0 1 -2 -2v-6" },
      { r: "slide", x: 0.7, y: -0.7, a: 1.2, o: [14, 10] },
    ],
    ["path", { d: "M16 16v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2h2" }, { r: "slide", x: -0.7, y: 0.7, a: 1.2, o: [10, 14] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M5.88 9L7 9L7 14.63L7.63 15.88L8.5 16.63L9.38 17L15 17L15 18.13L14.88 18.5L14.5 18.88L14.13 19L5.88 19L5.5 18.88L5.13 18.5L5 18.13L5 9.88L5.13 9.5L5.5 9.13Z" },
      { r: "slide", x: -0.7, y: 0.7, a: 1.2, o: [10, 14] },
    ],
    ["path", { d: "M9 10.38L13.63 15L9.88 15L9.5 14.88L9.13 14.5L9 14.13Z" }, { r: "slide", x: 0.7, y: -0.7, a: 1.2, o: [14, 10] }],
    [
      "path",
      { d: "M8.59 4.581c.362 -.359 .86 -.581 1.41 -.581h8a2 2 0 0 1 2 2v8c0 .556 -.227 1.06 -.594 1.422m-3.406 .578h-6a2 2 0 0 1 -2 -2v-6" },
      { r: "slide", x: 0.7, y: -0.7, a: 1.2, o: [14, 10] },
      "line",
    ],
    ["path", { d: "M16 16v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2h2", fill: "none" }, { r: "slide", x: -0.7, y: 0.7, a: 1.2, o: [10, 14] }],
    ["path", { d: "M16 16.75L16 17.75" }, { r: "slide", x: -0.7, y: 0.7, a: 1.2, o: [10, 14] }, "cut"],
    ["path", { d: "M6.25 8L7.25 8" }, { r: "slide", x: -0.7, y: 0.7, a: 1.2, o: [10, 14] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
