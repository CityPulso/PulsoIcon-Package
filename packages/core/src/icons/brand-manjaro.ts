import { icon } from "../icon.js";

// Drawn after Simple Icons "manjaro" (CC0-1.0). Manjaro is a trademark of its owner.
export const BrandManjaro = icon("BrandManjaro", "brand-manjaro", {
  nodes: [
    ["rect", { x: "3", y: "3", width: "4", height: "18", rx: "1" }, { r: "grow", o: [5, 21] }],
    ["rect", { x: "10", y: "3", width: "11", height: "4", rx: "1" }, { r: "growX", d: 0.1, o: [10, 5] }],
    ["rect", { x: "10", y: "10", width: "3.5", height: "11", rx: "1" }, { r: "grow", d: 0.18, o: [11.75, 21] }],
    ["rect", { x: "17", y: "10", width: "4", height: "11", rx: "1" }, { r: "grow", d: 0.26, o: [19, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 4L6 4L6 20L4 20Z" }, { r: "grow", o: [5, 21] }],
    ["path", { d: "M11 4L20 4L20 6L11 6Z" }, { r: "growX", d: 0.1, o: [10, 5] }],
    ["path", { d: "M11 11L12.5 11L12.5 20L11 20Z" }, { r: "grow", d: 0.18, o: [11.75, 21] }],
    ["path", { d: "M18 11L20 11L20 20L18 20Z" }, { r: "grow", d: 0.26, o: [19, 21] }],
    ["rect", { x: "3", y: "3", width: "4", height: "18", rx: "1", fill: "none" }, { r: "grow", o: [5, 21] }],
    ["rect", { x: "10", y: "3", width: "11", height: "4", rx: "1", fill: "none" }, { r: "growX", d: 0.1, o: [10, 5] }],
    ["rect", { x: "10", y: "10", width: "3.5", height: "11", rx: "1", fill: "none" }, { r: "grow", d: 0.18, o: [11.75, 21] }],
    ["rect", { x: "17", y: "10", width: "4", height: "11", rx: "1", fill: "none" }, { r: "grow", d: 0.26, o: [19, 21] }],
  ],
});
