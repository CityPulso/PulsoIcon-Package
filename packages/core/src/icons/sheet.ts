import { icon } from "../icon.js";

export const Sheet = icon("Sheet", "sheet", {
  nodes: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["line", { x1: "3", x2: "21", y1: "9", y2: "9" }, { r: "growX", d: 0.05, o: [12, 12] }],
    ["line", { x1: "3", x2: "21", y1: "15", y2: "15" }, { r: "growX", d: 0.11, o: [12, 12] }],
    ["line", { x1: "9", x2: "9", y1: "9", y2: "21" }, { r: "grow", d: 0.15, o: [12, 15] }],
    ["line", { x1: "15", x2: "15", y1: "9", y2: "21" }, { r: "grow", d: 0.21, o: [12, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 4L20 4L20 8L4 8Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M4 10L8 10L8 14L4 14Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M10 10L14 10L14 14L10 14Z" }, { r: "growX", d: 0.05, o: [12, 12] }],
    ["path", { d: "M16 10L20 10L20 14L16 14Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M4 16L8 16L8 20L4 20Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M10 16L14 16L14 20L10 20Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M16 16L20 16L20 20L16 20Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["line", { x1: "3", x2: "21", y1: "9", y2: "9" }, { r: "growX", d: 0.05, o: [12, 12] }, "cut"],
    ["line", { x1: "3", x2: "21", y1: "15", y2: "15" }, { r: "growX", d: 0.11, o: [12, 12] }, "cut"],
    ["line", { x1: "9", x2: "9", y1: "9", y2: "21" }, { r: "grow", d: 0.15, o: [12, 15] }, "cut"],
    ["line", { x1: "15", x2: "15", y1: "9", y2: "21" }, { r: "grow", d: 0.21, o: [12, 15] }, "cut"],
  ],
});
