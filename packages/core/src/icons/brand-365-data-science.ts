import { icon } from "../icon.js";

// Drawn after Simple Icons "365datascience" (CC0-1.0). 365 Data Science is a trademark of its owner.
export const Brand365DataScience = icon("Brand365DataScience", "brand-365-data-science", {
  nodes: [
    ["path", { d: "M5 8l6 9 8-11" }, { r: "draw" }],
    ["circle", { cx: "5", cy: "8", r: "1.5" }, { r: "pop", d: 0.1, o: [5, 8] }],
    ["circle", { cx: "11", cy: "17", r: "1.5" }, { r: "pop", d: 0.2, o: [11, 17] }],
    ["circle", { cx: "19", cy: "6", r: "1.5" }, { r: "pop", d: 0.3, o: [19, 6] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M5 8l6 9 8-11", fill: "none" }, { r: "draw" }],
    ["circle", { cx: "5", cy: "8", r: "1.5", fill: "none" }, { r: "pop", d: 0.1, o: [5, 8] }],
    ["circle", { cx: "11", cy: "17", r: "1.5", fill: "none" }, { r: "pop", d: 0.2, o: [11, 17] }],
    ["circle", { cx: "19", cy: "6", r: "1.5", fill: "none" }, { r: "pop", d: 0.3, o: [19, 6] }],
  ],
});
