import { icon } from "../icon.js";

export const DiscAi = icon("DiscAi", "disc-ai", {
  nodes: [
    ["path", { d: "M10 21.8A10 10 0 1 1 21.8 10" }, { r: "draw", o: [12, 12] }],
    ["circle", { cx: "12", cy: "12", r: "2" }, { r: "pop", d: 0.1, o: [12, 12] }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["path", { d: "M14 19h4" }, { r: "draw", d: 0.35, o: [16, 19] }],
    ["path", { d: "M21 15v6" }, { r: "draw", d: 0.45, o: [21, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 11L12.63 11.25L13 12L12.75 12.63L12 13L11.38 12.75L11 12L11.25 11.38Z" }, { r: "pop", d: 0.1, o: [12, 12] }],
    ["path", { d: "M16 16L16.75 16.38L17 17L17 18L15 18L15 17L15.13 16.63L15.38 16.25Z" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["path", { d: "M10 21.8A10 10 0 1 1 21.8 10", fill: "none" }, { r: "draw", o: [12, 12] }],
    ["circle", { cx: "12", cy: "12", r: "2", fill: "none" }, { r: "pop", d: 0.1, o: [12, 12] }],
    ["path", { d: "M14 21v-4a2 2 0 1 1 4 0v4", fill: "none" }, { r: "draw", d: 0.2, o: [16, 19] }],
    ["path", { d: "M14 19h4", fill: "none" }, { r: "draw", d: 0.35, o: [16, 19] }],
    ["path", { d: "M21 15v6", fill: "none" }, { r: "draw", d: 0.45, o: [21, 18] }],
  ],
});
