import { icon } from "../icon.js";

// Adapted from Tabler Icons "percentage-70" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Percentage70 = icon("Percentage70", "percentage-70", {
  nodes: [
    ["path", { d: "M12 3a9 9 0 1 1 -8.495 11.973l8.495 -2.973v-9", fill: "currentColor", stroke: "none" }, { r: "pop", a: 0.1, o: [12, 12] }],
    ["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" }, { r: "press", a: 0.04, o: [12, 12] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M12 3a9 9 0 1 1 -8.495 11.973l8.495 -2.973v-9", fill: "currentColor", stroke: "none" }, { r: "pop", a: 0.1, o: [12, 12] }],
    ["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
  ],
});
