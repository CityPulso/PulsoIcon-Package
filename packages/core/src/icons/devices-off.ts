import { icon } from "../icon.js";

// Adapted from Tabler Icons "devices-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DevicesOff = icon("DevicesOff", "devices-off", {
  nodes: [
    ["path", { d: "M13 9a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v8m-1 3h-6a1 1 0 0 1 -1 -1v-6" }, { r: "slide", x: 1, y: 0, a: 1.2, o: [17, 14] }],
    ["path", { d: "M18 8v-3a1 1 0 0 0 -1 -1h-9m-4 0a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h9" }],
    ["path", { d: "M16 9h2" }, { r: "slide", x: 1, y: 0, a: 1.2, o: [17, 14] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 5.38L12 13.38L12 17L4 17Z" }],
    ["path", { d: "M14 15.38L17.63 19L14 19Z" }, { r: "slide", x: 1, y: 0, a: 1.2, o: [17, 14] }],
    ["path", { d: "M13 9a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v8m-1 3h-6a1 1 0 0 1 -1 -1v-6", fill: "none" }, { r: "slide", x: 1, y: 0, a: 1.2, o: [17, 14] }],
    ["path", { d: "M13 18L13 13.75" }, { r: "slide", x: 1, y: 0, a: 1.2, o: [17, 14] }, "cut"],
    ["path", { d: "M18 8v-3a1 1 0 0 0 -1 -1h-9m-4 0a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h9", fill: "none" }],
    ["path", { d: "M16 9h2", fill: "none" }, { r: "slide", x: 1, y: 0, a: 1.2, o: [17, 14] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
