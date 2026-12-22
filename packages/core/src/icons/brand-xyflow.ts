import { icon } from "../icon.js";

// Drawn after Simple Icons "xyflow" (CC0-1.0). xyflow is a trademark of its owner.
export const BrandXyflow = icon("BrandXyflow", "brand-xyflow", {
  nodes: [
    ["rect", { x: "3", y: "3", width: "7", height: "7", rx: "2" }, { r: "press", a: 0.08, o: [6.5, 6.5] }],
    ["rect", { x: "14", y: "3", width: "7", height: "7", rx: "2" }, { r: "press", d: 0.05, a: 0.08, o: [17.5, 6.5] }],
    ["rect", { x: "3", y: "14", width: "7", height: "7", rx: "2" }, { r: "press", d: 0.1, a: 0.08, o: [6.5, 17.5] }],
    ["rect", { x: "14", y: "14", width: "7", height: "7", rx: "2" }, { r: "press", d: 0.15, a: 0.08, o: [17.5, 17.5] }],
    ["path", { d: "M10 6.5h4M17.5 10v4M10 17.5h4" }, { r: "draw", d: 0.2, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 4L9 4L9 9L4 9Z" }, { r: "press", a: 0.08, o: [6.5, 6.5] }],
    ["path", { d: "M15 4L20 4L20 9L15 9Z" }, { r: "press", d: 0.05, a: 0.08, o: [17.5, 6.5] }],
    ["path", { d: "M4 15L9 15L9 20L4 20Z" }, { r: "press", d: 0.1, a: 0.08, o: [6.5, 17.5] }],
    ["path", { d: "M15 15L20 15L20 20L15 20Z" }, { r: "press", d: 0.15, a: 0.08, o: [17.5, 17.5] }],
    ["rect", { x: "3", y: "3", width: "7", height: "7", rx: "2", fill: "none" }, { r: "press", a: 0.08, o: [6.5, 6.5] }],
    ["rect", { x: "14", y: "3", width: "7", height: "7", rx: "2", fill: "none" }, { r: "press", d: 0.05, a: 0.08, o: [17.5, 6.5] }],
    ["rect", { x: "3", y: "14", width: "7", height: "7", rx: "2", fill: "none" }, { r: "press", d: 0.1, a: 0.08, o: [6.5, 17.5] }],
    ["rect", { x: "14", y: "14", width: "7", height: "7", rx: "2", fill: "none" }, { r: "press", d: 0.15, a: 0.08, o: [17.5, 17.5] }],
    ["path", { d: "M10 6.5h4M17.5 10v4M10 17.5h4", fill: "none" }, { r: "draw", d: 0.2, o: [12, 12] }],
  ],
});
