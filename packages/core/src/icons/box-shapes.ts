import { icon } from "../icon.js";

// Adapted from Tabler Icons "box-shapes" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BoxShapes = icon("BoxShapes", "box-shapes", {
  nodes: [
    ["path", { d: "M4 13h16v5a3 3 0 0 1 -3 3h-10a3 3 0 0 1 -3 -3v-5" }],
    ["path", { d: "M10.6 13l1.1 -2.2l-1.6 -3.2l3.5 .5l2.6 -2.5l.6 3.6l3.2 1.6l-3.2 1.6l-.1 .6" }, { r: "twinkle", o: [15.5, 9] }],
    ["path", { d: "M5.5 3l2.5 2.5l-2.5 2.5l-2.5 -2.5l2.5 -2.5" }, { r: "bounce", d: 0.1, y: -1, a: 1.5 }],
    ["path", { d: "M12 4v.01" }, { r: "pop", d: 0.2, o: [12, 4] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M15.5 7.63L15.88 9.75L16.25 10.13L16.75 10.25L17.5 10.75L17.75 10.75L16.25 11.5L15.88 12L12.25 12L12.75 11L12.75 10.5L12.38 10L12.38 9.75L11.88 8.88L13 9L13.13 9.13L13.88 9.13Z",
      },
      { r: "twinkle", o: [15.5, 9] },
    ],
    ["path", { d: "M5 14L19 14L19 18.38L18.5 19.38L17.38 20L6.63 20L5.63 19.5L5 18.38Z" }],
    ["path", { d: "M4 13h16v5a3 3 0 0 1 -3 3h-10a3 3 0 0 1 -3 -3v-5", fill: "none" }],
    ["path", { d: "M11 13L19.25 13" }, undefined, "cut"],
    ["path", { d: "M10.6 13l1.1 -2.2l-1.6 -3.2l3.5 .5l2.6 -2.5l.6 3.6l3.2 1.6l-3.2 1.6l-.1 .6", fill: "none" }, { r: "twinkle", o: [15.5, 9] }],
    ["path", { d: "M18.72 11.44L16.8 12.4L16.7 13" }, { r: "twinkle", o: [15.5, 9] }, "cut"],
    ["path", { d: "M5.5 3l2.5 2.5l-2.5 2.5l-2.5 -2.5l2.5 -2.5", fill: "none" }, { r: "bounce", d: 0.1, y: -1, a: 1.5 }],
    ["path", { d: "M12 4v.01", fill: "none" }, { r: "pop", d: 0.2, o: [12, 4] }],
  ],
});
