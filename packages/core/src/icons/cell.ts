import { icon } from "../icon.js";

// Adapted from Tabler Icons "cell" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Cell = icon("Cell", "cell", {
  nodes: [
    ["path", { d: "M8 4l-4 2v5l4 2l4 -2v-5l-4 -2" }, { r: "pop", a: 0.15, o: [8, 8.5] }],
    ["path", { d: "M12 11l4 2l4 -2v-5l-4 -2l-4 2" }, { r: "pop", d: 0.1, a: 0.15, o: [16, 8.5] }],
    ["path", { d: "M8 13v5l4 2l4 -2v-5" }, { r: "pop", d: 0.2, a: 0.15, o: [12, 16.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8 5.13L11 6.63L11 10.38L8 11.88L5 10.38L5 6.63Z" }, { r: "pop", a: 0.15, o: [8, 8.5] }],
    ["path", { d: "M16 5.13L19 6.63L19 10.38L16 11.88L13 10.38L13 6.63Z" }, { r: "pop", d: 0.1, a: 0.15, o: [16, 8.5] }],
    ["path", { d: "M12 12.13L15 13.63L15 17.38L12 18.88L9 17.38L9 13.63Z" }, { r: "pop", d: 0.2, a: 0.15, o: [12, 16.5] }],
    ["path", { d: "M8 4l-4 2v5l4 2l4 -2v-5l-4 -2", fill: "none" }, { r: "pop", a: 0.15, o: [8, 8.5] }],
    ["path", { d: "M8.44 12.78L12 11L12 6.5" }, { r: "pop", a: 0.15, o: [8, 8.5] }, "cut"],
    ["path", { d: "M12 11l4 2l4 -2v-5l-4 -2l-4 2", fill: "none" }, { r: "pop", d: 0.1, a: 0.15, o: [16, 8.5] }],
    ["path", { d: "M12 11L15.56 12.78" }, { r: "pop", d: 0.1, a: 0.15, o: [16, 8.5] }, "cut"],
    ["path", { d: "M8 13v5l4 2l4 -2v-5", fill: "none" }, { r: "pop", d: 0.2, a: 0.15, o: [12, 16.5] }],
  ],
});
