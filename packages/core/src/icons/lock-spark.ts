import { icon } from "../icon.js";

// Adapted from Tabler Icons "lock-spark" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LockSpark = icon("LockSpark", "lock-spark", {
  nodes: [
    ["path", { d: "M12.013 21h-5.013c-1.105 0 -2 -.895 -2 -2v-6c0 -1.105 .895 -2 2 -2h10c.532 0 1.016 .208 1.374 .547" }],
    ["path", { d: "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }],
    ["path", { d: "M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5" }, { r: "twinkle", o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.88 12L15.88 12L15.88 12.38L14.5 12.38L13.38 12.75L12.75 13.38L12.5 14L11.5 14L10.75 14.38L10.38 14.75L10 15.5L10 16.5L10.38 17.25L10.75 17.63L11.5 18L12.38 18L12.38 20.13L12.25 20L6.88 20L6.5 19.88L6.13 19.5L6 19.13L6 12.88L6.13 12.5L6.5 12.13Z",
      },
    ],
    ["path", { d: "M12.013 21h-5.013c-1.105 0 -2 -.895 -2 -2v-6c0 -1.105 .895 -2 2 -2h10c.532 0 1.016 .208 1.374 .547", fill: "none" }],
    ["path", { d: "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }, undefined, "line"],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }, undefined, "line"],
    ["path", { d: "M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5" }, { r: "twinkle", o: [19, 19] }],
  ],
});
