import { icon } from "../icon.js";

// Adapted from Tabler Icons "flag-cancel" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FlagCancel = icon("FlagCancel", "flag-cancel", {
  nodes: [
    ["path", { d: "M13.342 14.941a4.993 4.993 0 0 1 -1.342 -.941a5 5 0 0 0 -7 0v-9a5 5 0 0 1 7 0a5 5 0 0 0 7 0v7" }, { r: "swing", a: 4, o: [5, 9.5] }],
    ["path", { d: "M5 21v-7" }],
    ["path", { d: "M16 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "pop", d: 0.1, o: [19, 19] }],
    ["path", { d: "M17 21l4 -4" }, { r: "draw", d: 0.3 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M19 17L19.13 17.13L19.5 17.13L17.13 19.5L17.13 19.13L17 19L17.38 17.88L17.88 17.38Z" }, { r: "pop", d: 0.1, o: [19, 19] }],
    ["path", { d: "M20.88 18.5L20.88 18.88L21 19L20.63 20.13L20.13 20.63L19.63 20.88L19.13 20.88L19 21L18.88 20.88L18.5 20.88Z" }, { r: "pop", d: 0.1, o: [19, 19] }],
    ["path", { d: "M13.342 14.941a4.993 4.993 0 0 1 -1.342 -.941a5 5 0 0 0 -7 0v-9a5 5 0 0 1 7 0a5 5 0 0 0 7 0v7", fill: "none" }, { r: "swing", a: 4, o: [5, 9.5] }],
    ["path", { d: "M5 21v-7", fill: "none" }],
    ["path", { d: "M16 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "pop", d: 0.1, o: [19, 19] }],
    ["path", { d: "M17 21l4 -4" }, { r: "draw", d: 0.3 }, "cut"],
  ],
});
