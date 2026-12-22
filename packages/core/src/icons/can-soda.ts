import { icon } from "../icon.js";

export const CanSoda = icon("CanSoda", "can-soda", {
  svg: { r: "shake", a: 1 },
  nodes: [
    ["path", { d: "m17 22 1.664-2.496a2 2 0 00.336-1.11V5.606a2 2 0 00-.336-1.11L17 2" }],
    ["path", { d: "M18 22H6" }],
    ["path", { d: "M18 2H6" }],
    ["path", { d: "M5 17h14" }, { r: "growX", d: 0.15, o: [12, 17] }],
    ["path", { d: "M5 7h14" }, { r: "growX", d: 0.21, o: [12, 7] }],
    ["path", { d: "m7 22-1.664-2.496A2 2 0 015 18.394V5.606a2 2 0 01.336-1.11L7 2" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7.5 3L16.5 3L16.63 3.38L17.75 4.88L18 5.5L18 6L6 6L6.13 5.13L7.38 3.38Z" }, { r: "growX", d: 0.21, o: [12, 7] }],
    ["path", { d: "M6 8L18 8L18 16L6 16Z" }, { r: "growX", d: 0.15, o: [12, 17] }],
    ["path", { d: "M6 18L18 18L18 18.5L17.75 19.13L16.63 20.63L16.5 21L7.5 21L7.38 20.63L6.25 19.13L6 18.5Z" }, { r: "growX", d: 0.15, o: [12, 17] }],
    ["path", { d: "m17 22 1.664-2.496a2 2 0 00.336-1.11V5.606a2 2 0 00-.336-1.11L17 2", fill: "none" }],
    ["path", { d: "M18 22H6", fill: "none" }],
    ["path", { d: "M18 2H6", fill: "none" }],
    ["path", { d: "M5 17h14" }, { r: "growX", d: 0.15, o: [12, 17] }, "cut"],
    ["path", { d: "M5 7h14" }, { r: "growX", d: 0.21, o: [12, 7] }, "cut"],
    ["path", { d: "m7 22-1.664-2.496A2 2 0 015 18.394V5.606a2 2 0 01.336-1.11L7 2", fill: "none" }],
  ],
});
