import { icon } from "../icon.js";

// Drawn after Simple Icons "nounproject" (CC0-1.0). Noun Project is a trademark of its owner.
export const BrandNounProject = icon("BrandNounProject", "brand-noun-project", {
  nodes: [
    ["circle", { cx: "5", cy: "12", r: "2.5" }, { r: "pop", o: [5, 12] }],
    ["path", { d: "M10 10l4 4M14 10l-4 4" }, { r: "spin", d: 0.1, a: 90, o: [12, 12] }],
    ["rect", { x: "16.5", y: "9.5", width: "5", height: "5" }, { r: "press", d: 0.2, a: 0.15, o: [19, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 10.5L6 10.88L6.5 12L6.13 13L5 13.5L4 13.13L3.5 12L3.88 11Z" }, { r: "pop", o: [5, 12] }],
    ["path", { d: "M17.5 10.5L20.5 10.5L20.5 13.5L17.5 13.5Z" }, { r: "press", d: 0.2, a: 0.15, o: [19, 12] }],
    ["circle", { cx: "5", cy: "12", r: "2.5", fill: "none" }, { r: "pop", o: [5, 12] }],
    ["path", { d: "M10 10l4 4M14 10l-4 4", fill: "none" }, { r: "spin", d: 0.1, a: 90, o: [12, 12] }],
    ["rect", { x: "16.5", y: "9.5", width: "5", height: "5", fill: "none" }, { r: "press", d: 0.2, a: 0.15, o: [19, 12] }],
  ],
});
