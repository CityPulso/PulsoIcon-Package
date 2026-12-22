import { icon } from "../icon.js";

// Adapted from Tabler Icons "code-variable-plus" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CodeVariablePlus = icon("CodeVariablePlus", "code-variable-plus", {
  text: true,
  nodes: [
    ["path", { d: "M13 16h-7a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v1" }],
    ["path", { d: "M16 18h6" }, { r: "pop", o: [19, 18] }],
    ["path", { d: "M19 15v6" }, { r: "pop", o: [19, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.88 9L18.13 9L18.5 9.13L18.88 9.5L19 9.88L19 11.25L19.63 11.88L15 11.88L14.88 12L14.38 12L13.88 12.25L13.25 12.88L12.88 14L12.88 15L5.88 15L5.5 14.88L5.13 14.5L5 14.13L5 9.88L5.13 9.5L5.5 9.13Z",
      },
    ],
    ["path", { d: "M13 16h-7a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v1", fill: "none" }],
    ["path", { d: "M16 18h6", fill: "none" }, { r: "pop", o: [19, 18] }],
    ["path", { d: "M19 15v6", fill: "none" }, { r: "pop", o: [19, 18] }],
  ],
});
