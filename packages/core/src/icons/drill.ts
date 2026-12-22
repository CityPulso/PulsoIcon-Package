import { icon } from "../icon.js";

export const Drill = icon("Drill", "drill", {
  nodes: [
    ["path", { d: "M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z" }, { r: "fade", o: [6.5, 20] }],
    ["path", { d: "M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8" }, { r: "shake", a: 0.6, o: [8, 10] }],
    ["path", { d: "M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3" }, { r: "spin", a: 720, o: [16, 6] }],
    ["path", { d: "M18 6h4" }, { r: "shake", x: 1, a: 1, o: [20, 6] }],
    ["path", { d: "m5 10-2 8" }, { r: "shake", a: 0.6, o: [8, 10] }],
    ["path", { d: "m7 18 2-8" }, { r: "shake", a: 0.6, o: [8, 10] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3.88 3L13 3L13 9L3.88 9L3.5 8.88L3.13 8.5L3 8.13L3 3.88L3.13 3.5L3.5 3.13Z" }, { r: "shake", a: 0.6, o: [8, 10] }],
    ["path", { d: "M5.88 11L7.75 11L7.38 12L6.63 15.5L6.13 17L4.25 17L4.63 16L4.63 15.63L5 14.5L5 14Z" }, { r: "shake", a: 0.6, o: [8, 10] }],
    ["path", { d: "M3 19L10 19L10 21L4.63 21L3.5 20.38L3 19.38Z" }, { r: "fade", o: [6.5, 20] }],
    ["path", { d: "M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z", fill: "none" }, { r: "fade", o: [6.5, 20] }],
    ["path", { d: "M3.5 18L7.5 18" }, { r: "fade", o: [6.5, 20] }, "cut"],
    ["path", { d: "M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8", fill: "none" }, { r: "shake", a: 0.6, o: [8, 10] }],
    ["path", { d: "M8.75 10L4.5 10" }, { r: "shake", a: 0.6, o: [8, 10] }, "cut"],
    ["path", { d: "M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3" }, { r: "spin", a: 720, o: [16, 6] }, "line"],
    ["path", { d: "M18 6h4", fill: "none" }, { r: "shake", x: 1, a: 1, o: [20, 6] }],
    ["path", { d: "m5 10-2 8", fill: "none" }, { r: "shake", a: 0.6, o: [8, 10] }],
    ["path", { d: "m7 18 2-8", fill: "none" }, { r: "shake", a: 0.6, o: [8, 10] }],
  ],
});
