import { icon } from "../icon.js";

// Drawn after Simple Icons "localsend" (CC0-1.0). LocalSend is a trademark of its owner.

export const BrandLocalsend = icon("BrandLocalsend", "brand-localsend", {
  nodes: [
    ["circle", { cx: "12", cy: "12", r: "9.5", strokeDasharray: "4.5 3" }, { r: "spin", a: 90, o: [12, 12] }],
    ["circle", { cx: "12", cy: "12", r: "4" }, { r: "pulse", d: 0.1, a: 0.15, o: [12, 12] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["circle", { cx: "12", cy: "12", r: "9.5", strokeDasharray: "4.5 3", fill: "none" }, { r: "spin", a: 90, o: [12, 12] }],
    ["circle", { cx: "12", cy: "12", r: "4", fill: "none" }, { r: "pulse", d: 0.1, a: 0.15, o: [12, 12] }],
  ],
});
