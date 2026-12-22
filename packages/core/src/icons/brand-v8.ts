import { icon } from "../icon.js";

// Drawn after Simple Icons "v8" (CC0-1.0). V8 is a trademark of its owner.

export const BrandV8 = icon("BrandV8", "brand-v8", {
  nodes: [
    ["path", { d: "M2 5h5M17 5h5M3 5l9 16 9-16" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["circle", { cx: "12", cy: "7", r: "2" }, { r: "spin", d: 0.1, o: [12, 9.5] }],
    ["circle", { cx: "12", cy: "11.5", r: "2.5" }, { r: "spin", d: 0.1, o: [12, 9.5] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M2 5h5M17 5h5M3 5l9 16 9-16", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["circle", { cx: "12", cy: "7", r: "2", fill: "none" }, { r: "spin", d: 0.1, o: [12, 9.5] }],
    ["circle", { cx: "12", cy: "11.5", r: "2.5", fill: "none" }, { r: "spin", d: 0.1, o: [12, 9.5] }],
  ],
});
