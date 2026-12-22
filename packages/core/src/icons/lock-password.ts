import { icon } from "../icon.js";

// Adapted from Tabler Icons "lock-password" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LockPassword = icon("LockPassword", "lock-password", {
  nodes: [
    ["path", { d: "M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -6" }],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }],
    ["path", { d: "M15 16h.01" }, { r: "pop", d: 0.2, o: [15, 16] }],
    ["path", { d: "M12.01 16h.01" }, { r: "pop", d: 0.1, o: [12.01, 16] }],
    ["path", { d: "M9.02 16h.01" }, { r: "pop", o: [9.02, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.88 12L17.13 12L17.5 12.13L17.88 12.5L18 12.88L18 19.13L17.88 19.5L17.5 19.88L17.13 20L6.88 20L6.5 19.88L6.13 19.5L6 19.13L6 12.88L6.13 12.5L6.5 12.13Z" }],
    ["path", { d: "M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -6", fill: "none" }],
    ["path", { d: "M8 11v-4a4 4 0 1 1 8 0v4" }, undefined, "line"],
    ["path", { d: "M15 16h.01" }, { r: "pop", d: 0.2, o: [15, 16] }, "cut"],
    ["path", { d: "M12.01 16h.01" }, { r: "pop", d: 0.1, o: [12.01, 16] }, "cut"],
    ["path", { d: "M9.02 16h.01" }, { r: "pop", o: [9.02, 16] }, "cut"],
  ],
});
