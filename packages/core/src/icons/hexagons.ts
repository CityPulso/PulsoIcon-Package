import { icon } from "../icon.js";

// Adapted from Tabler Icons "hexagons" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Hexagons = icon("Hexagons", "hexagons", {
  nodes: [
    ["path", { d: "M4 18v-5l4 -2l4 2v5l-4 2l-4 -2" }, { r: "pop", d: 0, o: [8, 15.5] }],
    ["path", { d: "M8 11v-5l4 -2l4 2v5" }, { r: "pop", d: 0.1, o: [12, 8.5] }],
    ["path", { d: "M12 13l4 -2l4 2v5l-4 2l-4 -2" }, { r: "pop", d: 0.2, o: [16, 15.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 5.13L15 6.63L15 10.38L12 11.88L9 10.38L9 6.63Z" }, { r: "pop", d: 0.1, o: [12, 8.5] }],
    ["path", { d: "M8 12.13L11 13.63L11 17.38L8 18.88L5 17.38L5 13.63Z" }, { r: "pop", d: 0, o: [8, 15.5] }],
    ["path", { d: "M16 12.13L19 13.63L19 17.38L16 18.88L13 17.38L13 13.63Z" }, { r: "pop", d: 0.2, o: [16, 15.5] }],
    ["path", { d: "M4 18v-5l4 -2l4 2v5l-4 2l-4 -2", fill: "none" }, { r: "pop", d: 0, o: [8, 15.5] }],
    ["path", { d: "M8.44 11.22L12 13L12 17.5" }, { r: "pop", d: 0, o: [8, 15.5] }, "cut"],
    ["path", { d: "M8 11v-5l4 -2l4 2v5", fill: "none" }, { r: "pop", d: 0.1, o: [12, 8.5] }],
    ["path", { d: "M12 13l4 -2l4 2v5l-4 2l-4 -2", fill: "none" }, { r: "pop", d: 0.2, o: [16, 15.5] }],
    ["path", { d: "M12 13L15.56 11.22" }, { r: "pop", d: 0.2, o: [16, 15.5] }, "cut"],
  ],
});
