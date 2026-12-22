import { icon } from "../icon.js";

export const Keyframes = icon("Keyframes", "keyframes", {
  nodes: [
    ["path", { d: "M7 6l5 6-5 6-5-6z" }, { r: "spin", a: 90, o: [7, 12] }],
    ["path", { d: "M15 6l5 6-5 6" }, { r: "slide", d: 0.1, x: 1, a: 1.5, o: [17.5, 12] }],
    ["path", { d: "M19 6l3 6-3 6" }, { r: "slide", d: 0.18, x: 1, a: 1.5, o: [20.5, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 7.63L9.5 10.5L9.88 11.13L10.75 12L9.88 12.88L9.5 13.5L7 16.38L4.5 13.5L4.13 12.88L3.25 12L4.13 11.13L4.5 10.5Z" }, { r: "spin", a: 90, o: [7, 12] }],
    ["path", { d: "M7 6l5 6-5 6-5-6z", fill: "none" }, { r: "spin", a: 90, o: [7, 12] }],
    ["path", { d: "M15 6l5 6-5 6", fill: "none" }, { r: "slide", d: 0.1, x: 1, a: 1.5, o: [17.5, 12] }],
    ["path", { d: "M19 6l3 6-3 6", fill: "none" }, { r: "slide", d: 0.18, x: 1, a: 1.5, o: [20.5, 12] }],
  ],
});
