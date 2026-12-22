import { icon } from "../icon.js";

export const ArchiveStack = icon("ArchiveStack", "archive-stack", {
  nodes: [
    ["path", { d: "M6 3h12" }, { r: "float", d: 0.2, o: [12, 3] }],
    ["path", { d: "M4 6h16" }, { r: "float", d: 0.1, o: [12, 6] }],
    ["rect", { width: "20", height: "4", x: "2", y: "9", rx: "1" }, { r: "lift", a: -6, o: [2, 13] }],
    ["path", { d: "M4 13v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" }, { r: "press", d: 0.05, a: 0.04, o: [12, 21] }],
    ["path", { d: "M10 17h4" }, { r: "growX", d: 0.15, o: [12, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3 10L21 10L21 12L3 12Z" }, { r: "lift", a: -6, o: [2, 13] }],
    ["path", { d: "M5 14L19 14L19 19.13L18.88 19.5L18.5 19.88L18.13 20L5.88 20L5.5 19.88L5.13 19.5L5 19.13Z" }, { r: "press", d: 0.05, a: 0.04, o: [12, 21] }],
    ["path", { d: "M6 3h12", fill: "none" }, { r: "float", d: 0.2, o: [12, 3] }],
    ["path", { d: "M4 6h16", fill: "none" }, { r: "float", d: 0.1, o: [12, 6] }],
    ["rect", { width: "20", height: "4", x: "2", y: "9", rx: "1", fill: "none" }, { r: "lift", a: -6, o: [2, 13] }],
    ["path", { d: "M20 13L4 13" }, { r: "lift", a: -6, o: [2, 13] }, "cut"],
    ["path", { d: "M4 13v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 21] }],
    ["path", { d: "M10 17h4" }, { r: "growX", d: 0.15, o: [12, 17] }, "cut"],
  ],
});
