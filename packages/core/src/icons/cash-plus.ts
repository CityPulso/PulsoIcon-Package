import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-plus" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashPlus = icon("CashPlus", "cash-plus", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M12 19h-4a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v2.5" }],
    ["path", { d: "M12 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }],
    ["path", { d: "M16 19h6" }, { r: "pop", o: [19, 19] }],
    ["path", { d: "M19 16v6" }, { r: "pop", o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6L16 6L16 8L7.5 8L6.75 8.38L6.38 8.75L6 9.5L6 14L4 14Z" }],
    [
      "path",
      {
        d: "M8 10L16.88 10L16.88 12.88L16.75 12.88L16.38 12.13L15.5 11.38L14.5 11L13.5 11L13.38 11.13L13 11.13L12.13 11.63L11.63 12.13L11.13 13L11.13 13.38L11 13.5L11.13 15L11.63 15.88L12.13 16.38L12.88 16.75L12.88 18.63L12.25 18L8 18Z",
      },
    ],
    ["path", { d: "M17.25 10L20 10L20 12.75L20.13 12.88L17.25 12.88Z" }],
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3", fill: "none" }],
    ["path", { d: "M12 19h-4a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v2.5", fill: "none" }],
    ["path", { d: "M7 15L7 10L7.08 9.62L7.44 9.17L8 9L17 9" }, undefined, "cut"],
    ["path", { d: "M12 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }],
    ["path", { d: "M16 19h6", fill: "none" }, { r: "pop", o: [19, 19] }],
    ["path", { d: "M19 16v6", fill: "none" }, { r: "pop", o: [19, 19] }],
  ],
});
