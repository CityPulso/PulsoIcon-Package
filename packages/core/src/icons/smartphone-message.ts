import { icon } from "../icon.js";

// Adapted from Tabler Icons "device-mobile-message" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SmartphoneMessage = icon("SmartphoneMessage", "smartphone-message", {
  nodes: [
    ["path", { d: "M11 3h10v8h-3l-4 2v-2h-3l0 -8" }, { r: "pop", d: 0.1, a: 0.15, o: [14, 11] }],
    ["path", { d: "M15 16v4a1 1 0 0 1 -1 1h-8a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1h2" }],
    ["path", { d: "M10 18v.01" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6 6L7.88 6L7.88 14L8.25 15.13L8.88 15.75L9.38 16L9.88 16L9.88 17L9.5 17.13L9 17.75L9.13 18.5L9.75 19L10.25 19L11 18.25L10.88 17.5L10.25 17L10.25 16.13L14 16.13L14 20L6 20Z",
      },
    ],
    ["path", { d: "M15 16v4a1 1 0 0 1 -1 1h-8a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1h2", fill: "none" }],
    ["path", { d: "M10 18v.01" }, undefined, "cut"],
    ["path", { d: "M11 3h10v8h-3l-4 2v-2h-3l0 -8" }, { r: "pop", d: 0.1, a: 0.15, o: [14, 11] }],
  ],
});
