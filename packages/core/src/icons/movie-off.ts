import { icon } from "../icon.js";

// Adapted from Tabler Icons "movie-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MovieOff = icon("MovieOff", "movie-off", {
  nodes: [
    ["path", { d: "M8 4h10a2 2 0 0 1 2 2v10m-.592 3.42c-.362 .359 -.859 .58 -1.408 .58h-12a2 2 0 0 1 -2 -2v-12c0 -.539 .213 -1.028 .56 -1.388" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M8 8v12" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M16 4v8m0 4v4" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M4 8h4" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M4 16h4" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M4 12h8m4 0h4" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M16 8h4" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M17 5L18.13 5L18.5 5.13L18.88 5.5L19 5.88L19 7L17 7Z" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M5 9L7 9L7 11L5 11Z" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M17 9L19 9L19 11L17 11Z" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M5 13L7 13L7 15L5 15Z" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M9 13L11.63 13L15 16.38L15 19L9 19Z" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M5 17L7 17L7 19L5.88 19L5.5 18.88L5.13 18.5L5 18.13Z" }, { r: "blink", o: [12, 12] }],
    [
      "path",
      { d: "M8 4h10a2 2 0 0 1 2 2v10m-.592 3.42c-.362 .359 -.859 .58 -1.408 .58h-12a2 2 0 0 1 -2 -2v-12c0 -.539 .213 -1.028 .56 -1.388", fill: "none" },
      { r: "blink", o: [12, 12] },
    ],
    ["path", { d: "M8 8v12", fill: "none" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M8 8.75L8 9.75" }, { r: "blink", o: [12, 12] }, "cut"],
    ["path", { d: "M8 12.25L8 19.5" }, { r: "blink", o: [12, 12] }, "cut"],
    ["path", { d: "M16 4v8m0 4v4", fill: "none" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M16 16.75L16 17.75" }, { r: "blink", o: [12, 12] }, "cut"],
    ["path", { d: "M4 8h4", fill: "none" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M6.25 8L7.25 8" }, { r: "blink", o: [12, 12] }, "cut"],
    ["path", { d: "M4 16h4" }, { r: "blink", o: [12, 12] }, "line"],
    ["path", { d: "M4 12h8m4 0h4", fill: "none" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M4.5 12L7.75 12" }, { r: "blink", o: [12, 12] }, "cut"],
    ["path", { d: "M10.25 12L11.25 12" }, { r: "blink", o: [12, 12] }, "cut"],
    ["path", { d: "M16 8h4", fill: "none" }, { r: "blink", o: [12, 12] }],
    ["path", { d: "M16.5 8L19.5 8" }, { r: "blink", o: [12, 12] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
