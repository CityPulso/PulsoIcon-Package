import { icon } from "../icon.js";

// Drawn after Simple Icons "matomo" (CC0-1.0). Matomo is a trademark of its owner.
export const BrandMatomo = icon("BrandMatomo", "brand-matomo", {
  nodes: [
    ["path", { d: "M5 17l6-8 4 6 4-4" }, { r: "draw" }],
    ["circle", { cx: "5", cy: "17", r: "2" }, { r: "pop", d: 0.1, o: [5, 17] }],
    ["circle", { cx: "11", cy: "9", r: "2" }, { r: "pop", d: 0.18, o: [11, 9] }],
    ["circle", { cx: "15", cy: "15", r: "2" }, { r: "pop", d: 0.26, o: [15, 15] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M5 17l6-8 4 6 4-4", fill: "none" }, { r: "draw" }],
    ["circle", { cx: "5", cy: "17", r: "2", fill: "none" }, { r: "pop", d: 0.1, o: [5, 17] }],
    ["circle", { cx: "11", cy: "9", r: "2", fill: "none" }, { r: "pop", d: 0.18, o: [11, 9] }],
    ["circle", { cx: "15", cy: "15", r: "2", fill: "none" }, { r: "pop", d: 0.26, o: [15, 15] }],
  ],
});
