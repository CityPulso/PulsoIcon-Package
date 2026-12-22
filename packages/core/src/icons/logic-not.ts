import { icon } from "../icon.js";

// Adapted from Tabler Icons "logic-not" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LogicNot = icon("LogicNot", "logic-not", {
  nodes: [
    ["path", { d: "M22 12h-3" }, { r: "draw", d: 0.4 }],
    ["path", { d: "M2 9h3" }, { r: "draw" }],
    ["path", { d: "M2 15h3" }, { r: "draw" }],
    ["path", { d: "M5 5l10 7l-10 7l0 -14" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M15 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", d: 0.3, o: [17, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 7L6.38 7.13L8.13 8.5L8.5 8.63L9.75 9.63L10.13 9.75L11 10.5L11.38 10.63L13.25 12L6.13 17L6 17Z" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M22 12h-3", fill: "none" }, { r: "draw", d: 0.4 }],
    ["path", { d: "M2 9h3" }, { r: "draw" }, "line"],
    ["path", { d: "M2 15h3" }, { r: "draw" }, "line"],
    ["path", { d: "M5 5l10 7l-10 7l0 -14", fill: "none" }, { r: "press", d: 0.15, a: 0.08, o: [12, 12] }],
    ["path", { d: "M15 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", d: 0.3, o: [17, 12] }],
  ],
});
