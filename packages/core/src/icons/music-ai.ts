import { icon } from "../icon.js";

export const MusicAi = icon("MusicAi", "music-ai", {
  nodes: [
    ["circle", { cx: "7", cy: "17", r: "3" }, { r: "bounce", y: -1, a: 2, o: [10, 12] }],
    ["path", { d: "M10 17V3l6 3.5" }, { r: "bounce", y: -1, a: 2, o: [10, 12] }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["path", { d: "M14 19h4" }, { r: "draw", d: 0.35, o: [16, 19] }],
    ["path", { d: "M21 15v6" }, { r: "draw", d: 0.45, o: [21, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 15L8.13 15.38L8.63 15.88L9 17L8.63 18.13L8.13 18.63L7 19L5.88 18.63L5.38 18.13L5 17L5.38 15.88L5.88 15.38Z" }, { r: "bounce", y: -1, a: 2, o: [10, 12] }],
    ["path", { d: "M16 16L16.75 16.38L17 17L17 18L15 18L15 17L15.13 16.63L15.38 16.25Z" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["circle", { cx: "7", cy: "17", r: "3", fill: "none" }, { r: "bounce", y: -1, a: 2, o: [10, 12] }],
    ["path", { d: "M9.12 14.88L9.51 15.46" }, { r: "bounce", y: -1, a: 2, o: [10, 12] }, "cut"],
    ["path", { d: "M10 17V3l6 3.5", fill: "none" }, { r: "bounce", y: -1, a: 2, o: [10, 12] }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4", fill: "none" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["path", { d: "M14 19h4", fill: "none" }, { r: "draw", d: 0.35, o: [16, 19] }],
    ["path", { d: "M21 15v6", fill: "none" }, { r: "draw", d: 0.45, o: [21, 18] }],
  ],
});
