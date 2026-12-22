import { icon } from "../icon.js";

// Adapted from Tabler Icons "target-arrow" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TargetArrow = icon("TargetArrow", "target-arrow", {
  nodes: [
    ["path", { d: "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }, { r: "pop", d: 0.35, o: [12, 12] }],
    ["path", { d: "M12 7a5 5 0 1 0 5 5" }],
    ["path", { d: "M13 3.055a9 9 0 1 0 7.941 7.945" }],
    ["path", { d: "M15 6v3h3l3 -3h-3v-3l-3 3" }, { r: "drop", x: 1, y: -1, a: 4 }],
    ["path", { d: "M15 9l-3 3" }, { r: "drop", x: 1, y: -1, a: 4 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M17 5.38L17 6.25L17.13 6.5L17.75 7L18.63 7L17.63 8L16 8L16 6.38Z" }, { r: "drop", x: 1, y: -1, a: 4 }],
    ["path", { d: "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", fill: "none" }, { r: "pop", d: 0.35, o: [12, 12] }],
    ["path", { d: "M12 7a5 5 0 1 0 5 5", fill: "none" }],
    ["path", { d: "M13 3.055a9 9 0 1 0 7.941 7.945", fill: "none" }],
    ["path", { d: "M15 6v3h3l3 -3h-3v-3l-3 3", fill: "none" }, { r: "drop", x: 1, y: -1, a: 4 }],
    ["path", { d: "M15 9l-3 3", fill: "none" }, { r: "drop", x: 1, y: -1, a: 4 }],
  ],
});
