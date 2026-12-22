import { icon } from "../icon.js";

export const BedSingle = icon("BedSingle", "bed-single", {
  nodes: [
    ["path", { d: "M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" }, { r: "float", a: 1.5, o: [12, 7] }],
    ["path", { d: "M3 18h18" }, { r: "press", a: 0.04, o: [12, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.88 5L17.13 5L17.5 5.13L17.88 5.5L18 5.88L18 9L6 9L6 5.88L6.13 5.5L6.5 5.13Z" }, { r: "float", a: 1.5, o: [12, 7] }],
    ["path", { d: "M4.88 11L19.13 11L19.5 11.13L19.88 11.5L20 11.88L20 17L4 17L4 11.88L4.13 11.5L4.5 11.13Z" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M5.25 10L18.75 10" }, { r: "press", a: 0.04, o: [12, 20] }, "cut"],
    ["path", { d: "M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4", fill: "none" }, { r: "float", a: 1.5, o: [12, 7] }],
    ["path", { d: "M3 18h18", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
  ],
});
