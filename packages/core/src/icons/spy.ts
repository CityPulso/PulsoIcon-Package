import { icon } from "../icon.js";

// Adapted from Tabler Icons "spy" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Spy = icon("Spy", "spy", {
  nodes: [
    ["path", { d: "M3 11h18" }, { r: "lift", y: -1, a: -6, o: [12, 7.5] }],
    ["path", { d: "M5 11v-4a3 3 0 0 1 3 -3h8a3 3 0 0 1 3 3v4" }, { r: "lift", y: -1, a: -6, o: [12, 7.5] }],
    ["path", { d: "M4 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "blink", d: 0.25, o: [7, 17] }],
    ["path", { d: "M14 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "blink", d: 0.25, o: [17, 17] }],
    ["path", { d: "M10 17h4" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7.63 5L16.38 5L16.75 5.25L17 5.25L17.5 5.63L18 6.63L18 10L6 10L6 6.63L6.5 5.63Z" }, { r: "lift", y: -1, a: -6, o: [12, 7.5] }],
    ["path", { d: "M7 15L8.13 15.38L8.63 15.88L9 17L8.63 18.13L8.13 18.63L7 19L5.88 18.63L5.38 18.13L5 17L5.38 15.88L5.88 15.38Z" }, { r: "blink", d: 0.25, o: [7, 17] }],
    [
      "path",
      { d: "M17 15L18.13 15.38L18.63 15.88L19 17L18.63 18.13L18.13 18.63L17 19L15.88 18.63L15.38 18.13L15 17L15.38 15.88L15.88 15.38Z" },
      { r: "blink", d: 0.25, o: [17, 17] },
    ],
    ["path", { d: "M3 11h18", fill: "none" }, { r: "lift", y: -1, a: -6, o: [12, 7.5] }],
    ["path", { d: "M5 11v-4a3 3 0 0 1 3 -3h8a3 3 0 0 1 3 3v4", fill: "none" }, { r: "lift", y: -1, a: -6, o: [12, 7.5] }],
    ["path", { d: "M4 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "blink", d: 0.25, o: [7, 17] }],
    ["path", { d: "M14 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "blink", d: 0.25, o: [17, 17] }],
    ["path", { d: "M10 17h4", fill: "none" }],
  ],
});
