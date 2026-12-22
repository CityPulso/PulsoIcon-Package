import { icon } from "../icon.js";

// Adapted from Tabler Icons "notebook-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const NotebookOff = icon("NotebookOff", "notebook-off", {
  nodes: [
    ["path", { d: "M8 4h9a2 2 0 0 1 2 2v9m-.179 3.828a2 2 0 0 1 -1.821 1.172h-11a1 1 0 0 1 -1 -1v-14m4 -1v1m0 4v13" }, { r: "open", o: [5, 12] }],
    ["path", { d: "M13 8h2" }, { r: "growX", d: 0.2, o: [13, 8] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 7.38L8 9.38L8 19L6 19Z" }, { r: "open", o: [5, 12] }],
    ["path", { d: "M10 11.38L17.5 18.88L17.25 19L10 19Z" }, { r: "open", o: [5, 12] }],
    ["path", { d: "M8 4h9a2 2 0 0 1 2 2v9m-.179 3.828a2 2 0 0 1 -1.821 1.172h-11a1 1 0 0 1 -1 -1v-14m4 -1v1m0 4v13", fill: "none" }, { r: "open", o: [5, 12] }],
    ["path", { d: "M9 9.75L9 19.75" }, { r: "open", o: [5, 12] }, "cut"],
    ["path", { d: "M13 8h2", fill: "none" }, { r: "growX", d: 0.2, o: [13, 8] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
