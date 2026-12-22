import { icon } from "../icon.js";

// Adapted from Tabler Icons "devices-bolt" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DevicesBolt = icon("DevicesBolt", "devices-bolt", {
  nodes: [
    ["path", { d: "M13 19v-10a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v3.5" }],
    ["path", { d: "M18 8v-3a1 1 0 0 0 -1 -1h-13a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h9" }],
    ["path", { d: "M19 16l-2 3h4l-2 3" }, { r: "flicker", d: 0.1 }],
    ["path", { d: "M16 9h2" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 5L17 5L17 7L13.5 7L12.75 7.38L12.38 7.75L12 8.5L12 17L4 17Z" }],
    ["path", { d: "M13 19v-10a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v3.5", fill: "none" }],
    ["path", { d: "M16 8L17.75 8" }, undefined, "cut"],
    ["path", { d: "M18 8v-3a1 1 0 0 0 -1 -1h-13a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h9", fill: "none" }],
    ["path", { d: "M19 16l-2 3h4l-2 3", fill: "none" }, { r: "flicker", d: 0.1 }],
    ["path", { d: "M16 9h2", fill: "none" }],
  ],
});
