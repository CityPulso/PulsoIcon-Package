import { icon } from "../icon.js";

// Adapted from Tabler Icons "home-key" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HomeKey = icon("HomeKey", "home-key", {
  nodes: [
    ["path", { d: "M5 12h-2l9 -9l8.001 8.001" }],
    ["path", { d: "M5 12v7c0 1.105 .895 2 2 2h3" }],
    ["path", { d: "M9 21v-6c0 -1.105 .895 -2 2 -2h2c.767 0 1.432 .431 1.768 1.064" }],
    ["path", { d: "M17 20l-1 -1" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M18.586 18.414a2 2 0 0 0 2.828 -2.828a2 2 0 1 0 -2.828 2.828" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M14 21l1 1l3.5 -3.5" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M19.88 16L20.63 16.25L20.88 16.63L20.88 17.38L20.38 17.88L19.63 17.88L19.38 17.75L19 17L19.25 16.25Z" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M5 12h-2l9 -9l8.001 8.001", fill: "none" }],
    ["path", { d: "M5 12v7c0 1.105 .895 2 2 2h3", fill: "none" }],
    ["path", { d: "M9 21v-6c0 -1.105 .895 -2 2 -2h2c.767 0 1.432 .431 1.768 1.064", fill: "none" }],
    ["path", { d: "M17 20l-1 -1", fill: "none" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M18.586 18.414a2 2 0 0 0 2.828 -2.828a2 2 0 1 0 -2.828 2.828", fill: "none" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M14 21l1 1l3.5 -3.5", fill: "none" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
  ],
});
