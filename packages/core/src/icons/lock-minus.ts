import { icon } from "../icon.js";

// Adapted from Tabler Icons "lock-minus" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LockMinus = icon("LockMinus", "lock-minus", {
  nodes: [
    ["path", { d: "M12.5 21h-5.5a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v2" }],
    ["path", { d: "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }],
    ["path", { d: "M16 19h6" }, { r: "pop", o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.88 12L15.88 12L15.88 15.88L15 15.88L14.88 16L14.38 16L14 16.25L14 15.5L13.63 14.75L13.25 14.38L12.5 14L11.5 14L10.75 14.38L10.38 14.75L10 15.5L10 16.5L10.38 17.25L10.75 17.63L11.5 18L12.5 18L13 17.75L12.88 18L12.88 20L13 20.13L12.75 20L6.88 20L6.5 19.88L6.13 19.5L6 19.13L6 12.88L6.13 12.5L6.5 12.13Z",
      },
    ],
    ["path", { d: "M16.25 12L17.13 12L17.5 12.13L17.88 12.5L18 12.88L18 15.25L18.63 15.88L16.25 15.88Z" }],
    ["path", { d: "M12.5 21h-5.5a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v2", fill: "none" }],
    ["path", { d: "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }, undefined, "cut"],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }, undefined, "line"],
    ["path", { d: "M16 19h6", fill: "none" }, { r: "pop", o: [19, 19] }],
  ],
});
