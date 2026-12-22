import { icon } from "../icon.js";

// Adapted from Tabler Icons "percentage-33" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Percentage33 = icon("Percentage33", "percentage-33", {
  nodes: [
    ["path", { d: "M12 3a9 9 0 0 1 7.794 13.5l-7.79 -4.497v-9", fill: "currentColor", stroke: "none" }, { r: "pop", a: 0.1, o: [12, 12] }],
    ["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" }, { r: "press", a: 0.04, o: [12, 12] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M12 3a9 9 0 0 1 7.794 13.5l-7.79 -4.497v-9", fill: "currentColor", stroke: "none" }, { r: "pop", a: 0.1, o: [12, 12] }],
    ["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
  ],
});
