import { icon } from "../icon.js";

// Drawn after Simple Icons "oclc" (CC0-1.0). OCLC is a trademark of its owner.
export const BrandOclc = icon("BrandOclc", "brand-oclc", {
  nodes: [
    ["circle", { cx: "10", cy: "9.5", r: "7" }, { r: "pop", o: [10, 9.5] }],
    ["circle", { cx: "14.5", cy: "14", r: "5.5" }, { r: "pop", d: 0.1, o: [14.5, 14] }],
    ["circle", { cx: "10", cy: "17.5", r: "3.5" }, { r: "pop", d: 0.2, o: [10, 17.5] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["circle", { cx: "10", cy: "9.5", r: "7", fill: "none" }, { r: "pop", o: [10, 9.5] }],
    ["circle", { cx: "14.5", cy: "14", r: "5.5", fill: "none" }, { r: "pop", d: 0.1, o: [14.5, 14] }],
    ["circle", { cx: "10", cy: "17.5", r: "3.5", fill: "none" }, { r: "pop", d: 0.2, o: [10, 17.5] }],
  ],
});
