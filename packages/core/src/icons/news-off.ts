import { icon } from "../icon.js";

// Adapted from Tabler Icons "news-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const NewsOff = icon("NewsOff", "news-off", {
  nodes: [
    [
      "path",
      { d: "M16 6h3a1 1 0 0 1 1 1v9m-.606 3.435a2 2 0 0 1 -3.394 -1.435v-2m0 -4v-7a1 1 0 0 0 -1 -1h-7m-3.735 .321a1 1 0 0 0 -.265 .679v12a3 3 0 0 0 3 3h11" },
      { r: "open", o: [12, 12] },
    ],
    ["path", { d: "M8 12h4" }, { r: "growX", d: 0.2, o: [8, 12] }],
    ["path", { d: "M8 16h4" }, { r: "growX", d: 0.3, o: [8, 16] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 6.38L9.63 11L7.75 11L7.5 11.13L7 11.75L7.13 12.5L7.75 13L11.63 13L15 16.38L15 18.63L15.13 19L6.63 19L5.5 18.38L5 17.38Z" }, { r: "open", o: [12, 12] }],
    [
      "path",
      { d: "M16 6h3a1 1 0 0 1 1 1v9m-.606 3.435a2 2 0 0 1 -3.394 -1.435v-2m0 -4v-7a1 1 0 0 0 -1 -1h-7m-3.735 .321a1 1 0 0 0 -.265 .679v12a3 3 0 0 0 3 3h11", fill: "none" },
      { r: "open", o: [12, 12] },
    ],
    ["path", { d: "M16.25 18.93L16.08 18.58L16 18L16 16.75" }, { r: "open", o: [12, 12] }, "cut"],
    ["path", { d: "M8 12h4", fill: "none" }, { r: "growX", d: 0.2, o: [8, 12] }],
    ["path", { d: "M8 12L11.25 12" }, { r: "growX", d: 0.2, o: [8, 12] }, "cut"],
    ["path", { d: "M8 16h4" }, { r: "growX", d: 0.3, o: [8, 16] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
