import { icon } from "../icon.js";

// Adapted from Tabler Icons "file-isr" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FileIsr = icon("FileIsr", "file-isr", {
  nodes: [
    ["path", { d: "M15 3v4a1 1 0 0 0 1 1h4" }],
    ["path", { d: "M15 3v4a1 1 0 0 0 1 1h4" }],
    ["path", { d: "M6 8v-3a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7" }],
    ["path", { d: "M3 15l3 -3l3 3" }, { r: "bounce", y: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M16 5.38L17.63 7L16 7Z" }],
    ["path", { d: "M15 3v4a1 1 0 0 0 1 1h4", fill: "none" }],
    ["path", { d: "M15 3v4a1 1 0 0 0 1 1h4", fill: "none" }],
    ["path", { d: "M6 8v-3a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7", fill: "none" }],
    ["path", { d: "M3 15l3 -3l3 3", fill: "none" }, { r: "bounce", y: -1, a: 1.5 }],
  ],
});
