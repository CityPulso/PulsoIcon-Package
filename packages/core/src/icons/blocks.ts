import { icon } from "../icon.js";

export const Blocks = icon("Blocks", "blocks", {
  nodes: [
    ["path", { d: "M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" }, { r: "press", d: 0.15, a: 0.05, o: [10, 14] }],
    ["rect", { x: "14", y: "2", width: "8", height: "8", rx: "1" }, { r: "drop", x: 1, y: -1, a: 3, o: [18, 6] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M15 3L21 3L21 9L15 9Z" }, { r: "drop", x: 1, y: -1, a: 3, o: [18, 6] }],
    ["path", { d: "M3.88 7L9 7L9 13L3 13L3 7.88L3.13 7.5L3.5 7.13Z" }, { r: "press", d: 0.15, a: 0.05, o: [10, 14] }],
    ["path", { d: "M3 15L9 15L9 21L3.88 21L3.5 20.88L3.13 20.5L3 20.13Z" }, { r: "press", d: 0.15, a: 0.05, o: [10, 14] }],
    ["path", { d: "M11 15L17 15L17 20.13L16.88 20.5L16.5 20.88L16.13 21L11 21Z" }, { r: "press", d: 0.15, a: 0.05, o: [10, 14] }],
    ["path", { d: "M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2", fill: "none" }, { r: "press", d: 0.15, a: 0.05, o: [10, 14] }],
    ["path", { d: "M10 21.5L10 14.25" }, { r: "press", d: 0.15, a: 0.05, o: [10, 14] }, "cut"],
    ["path", { d: "M9.75 14L2.5 14" }, { r: "press", d: 0.15, a: 0.05, o: [10, 14] }, "cut"],
    ["rect", { x: "14", y: "2", width: "8", height: "8", rx: "1", fill: "none" }, { r: "drop", x: 1, y: -1, a: 3, o: [18, 6] }],
  ],
});
