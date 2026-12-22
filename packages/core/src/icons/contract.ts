import { icon } from "../icon.js";

// Adapted from Tabler Icons "contract" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Contract = icon("Contract", "contract", {
  nodes: [
    ["path", { d: "M8 21h-2a3 3 0 0 1 -3 -3v-1h5.5" }],
    ["path", { d: "M17 8.5v-3.5a2 2 0 1 1 2 2h-2" }],
    ["path", { d: "M19 3h-11a3 3 0 0 0 -3 3v11" }],
    ["path", { d: "M9 7h4" }, { r: "growX", d: 0.15, o: [9, 7] }],
    ["path", { d: "M9 11h4" }, { r: "growX", d: 0.25, o: [9, 11] }],
    ["path", { d: "M18.42 12.61a2.1 2.1 0 0 1 2.97 2.97l-6.39 6.42h-3v-3l6.42 -6.39" }, { r: "tilt", a: 12, o: [12, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18.63 4.13L19.38 4.13L19.63 4.25L19.88 4.63L19.88 5.38L19.25 5.88L18 6L18 5.13L18.25 4.5Z" }],
    [
      "path",
      { d: "M19.88 13L20.63 13.25L21 14.13L20.88 14.25L20.88 14.63L20.13 15.5L14.63 21L13 21L13 19.38L18.5 13.88L19.38 13.13L19.75 13.13Z" },
      { r: "tilt", a: 12, o: [12, 21] },
    ],
    ["path", { d: "M8 21h-2a3 3 0 0 1 -3 -3v-1h5.5", fill: "none" }],
    ["path", { d: "M17 8.5v-3.5a2 2 0 1 1 2 2h-2", fill: "none" }],
    ["path", { d: "M17.34 3.89L17.7 3.59" }, undefined, "cut"],
    ["path", { d: "M19 3h-11a3 3 0 0 0 -3 3v11", fill: "none" }],
    ["path", { d: "M9 7h4", fill: "none" }, { r: "growX", d: 0.15, o: [9, 7] }],
    ["path", { d: "M9 11h4", fill: "none" }, { r: "growX", d: 0.25, o: [9, 11] }],
    ["path", { d: "M18.42 12.61a2.1 2.1 0 0 1 2.97 2.97l-6.39 6.42h-3v-3l6.42 -6.39", fill: "none" }, { r: "tilt", a: 12, o: [12, 21] }],
  ],
});
