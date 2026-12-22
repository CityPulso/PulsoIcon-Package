import { icon } from "../icon.js";

// Adapted from Tabler Icons "devices-question" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DevicesQuestion = icon("DevicesQuestion", "devices-question", {
  nodes: [
    ["path", { d: "M15 20h-1a1 1 0 0 1 -1 -1v-10a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v2" }],
    ["path", { d: "M18 8v-3a1 1 0 0 0 -1 -1h-13a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h9" }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.35, o: [19, 22] }],
    ["path", { d: "M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M16 9h2" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 5L17 5L17 7L13.5 7L12.75 7.38L12.38 7.75L12 8.5L12 17L4 17Z" }],
    ["path", { d: "M14 9L15 9L15.13 9.5L15.5 9.88L16 10L16 11L16.13 11.13L16.13 12L15.38 12.25L14.75 12.88L14.5 13.38L14.5 14L14.38 14.13L14.38 17.88L14 17.88Z" }],
    ["path", { d: "M16.38 10L17.88 10L17.88 12L16.5 12Z" }],
    ["path", { d: "M15 20h-1a1 1 0 0 1 -1 -1v-10a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v2" }, undefined, "line"],
    ["path", { d: "M18 8v-3a1 1 0 0 0 -1 -1h-13a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h9", fill: "none" }],
    ["path", { d: "M16 9h2", fill: "none" }],
    ["path", { d: "M19 22v.01", fill: "none" }, { r: "pop", d: 0.35, o: [19, 22] }],
    ["path", { d: "M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
