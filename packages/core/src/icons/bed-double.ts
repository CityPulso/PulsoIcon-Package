import { icon } from "../icon.js";

export const BedDouble = icon("BedDouble", "bed-double", {
  nodes: [
    ["path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" }, { r: "float", a: 1.5, o: [12, 7] }],
    ["path", { d: "M12 4v6" }, { r: "fade", d: 0.1, o: [12, 7] }],
    ["path", { d: "M2 18h20" }, { r: "press", a: 0.04, o: [12, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.88 5L11 5L11 9L5 9L5 5.88L5.13 5.5L5.5 5.13Z" }, { r: "float", a: 1.5, o: [12, 7] }],
    ["path", { d: "M13 5L18.13 5L18.5 5.13L18.88 5.5L19 5.88L19 9L13 9Z" }, { r: "float", a: 1.5, o: [12, 7] }],
    ["path", { d: "M3.88 11L20.13 11L20.5 11.13L20.88 11.5L21 11.88L21 17L3 17L3 11.88L3.13 11.5L3.5 11.13Z" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M4.25 10L19.75 10" }, { r: "press", a: 0.04, o: [12, 20] }, "cut"],
    ["path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4", fill: "none" }, { r: "float", a: 1.5, o: [12, 7] }],
    ["path", { d: "M12 4v6" }, { r: "fade", d: 0.1, o: [12, 7] }, "cut"],
    ["path", { d: "M2 18h20", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
  ],
});
