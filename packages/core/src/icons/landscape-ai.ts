import { icon } from "../icon.js";

export const LandscapeAi = icon("LandscapeAi", "landscape-ai", {
  nodes: [
    ["circle", { cx: "16", cy: "7", r: "2.5" }, { r: "rise", d: 0.1, a: 3, o: [16, 7] }],
    ["path", { d: "M10 20H2L8.5 9l3 5" }, { r: "press", a: 0.04, o: [7, 20] }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["path", { d: "M14 19h4" }, { r: "draw", d: 0.35, o: [16, 19] }],
    ["path", { d: "M21 15v6" }, { r: "draw", d: 0.45, o: [21, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M16 5.5L17 5.88L17.5 7L17.13 8L16 8.5L15 8.13L14.5 7L14.88 6Z" }, { r: "rise", d: 0.1, a: 3, o: [16, 7] }],
    ["path", { d: "M16 16L16.75 16.38L17 17L17 18L15 18L15 17L15.13 16.63L15.38 16.25Z" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["circle", { cx: "16", cy: "7", r: "2.5", fill: "none" }, { r: "rise", d: 0.1, a: 3, o: [16, 7] }],
    ["path", { d: "M10 20H2L8.5 9l3 5", fill: "none" }, { r: "press", a: 0.04, o: [7, 20] }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4", fill: "none" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["path", { d: "M14 19h4", fill: "none" }, { r: "draw", d: 0.35, o: [16, 19] }],
    ["path", { d: "M21 15v6", fill: "none" }, { r: "draw", d: 0.45, o: [21, 18] }],
  ],
});
