import { icon } from "../icon.js";

export const BrandBehance = icon("BrandBehance", "brand-behance", {
  nodes: [
    ["path", { d: "M3 6h4.5a3 3 0 0 1 0 6H3zm0 6h5a3 3 0 0 1 0 6H3z" }, { r: "press", a: 0.05, o: [7, 12] }],
    ["path", { d: "M14 14.5h7a3.5 3.5 0 1 0-1 2.5" }, { r: "draw", d: 0.1, o: [17.5, 14.5] }],
    ["path", { d: "M15 7.5h5" }, { r: "pop", d: 0.25, o: [17.5, 7.5] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M3 6h4.5a3 3 0 0 1 0 6H3zm0 6h5a3 3 0 0 1 0 6H3z", fill: "none" }, { r: "press", a: 0.05, o: [7, 12] }],
    ["path", { d: "M14 14.5h7a3.5 3.5 0 1 0-1 2.5", fill: "none" }, { r: "draw", d: 0.1, o: [17.5, 14.5] }],
    ["path", { d: "M15 7.5h5", fill: "none" }, { r: "pop", d: 0.25, o: [17.5, 7.5] }],
  ],
});
