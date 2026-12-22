import { icon } from "../icon.js";

export const Dices = icon("Dices", "dices", {
  nodes: [
    ["rect", { width: "12", height: "12", x: "2", y: "10", rx: "2", ry: "2" }, { r: "spin", a: -90, o: [8, 16] }],
    ["path", { d: "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6" }, { r: "spin", d: 0.1, a: 90, o: [16, 8] }],
    ["path", { d: "M6 18h.01" }, { r: "spin", a: -90, o: [8, 16] }],
    ["path", { d: "M10 14h.01" }, { r: "spin", a: -90, o: [8, 16] }],
    ["path", { d: "M15 6h.01" }, { r: "spin", d: 0.1, a: 90, o: [16, 8] }],
    ["path", { d: "M18 9h.01" }, { r: "spin", d: 0.1, a: 90, o: [16, 8] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3 11L13 11L13 21L3 21Z" }, { r: "spin", a: -90, o: [8, 16] }],
    ["rect", { width: "12", height: "12", x: "2", y: "10", rx: "2", ry: "2", fill: "none" }, { r: "spin", a: -90, o: [8, 16] }],
    ["path", { d: "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6", fill: "none" }, { r: "spin", d: 0.1, a: 90, o: [16, 8] }],
    ["path", { d: "M6 18h.01" }, { r: "spin", a: -90, o: [8, 16] }, "cut"],
    ["path", { d: "M10 14h.01" }, { r: "spin", a: -90, o: [8, 16] }, "cut"],
    ["path", { d: "M15 6h.01", fill: "none" }, { r: "spin", d: 0.1, a: 90, o: [16, 8] }],
    ["path", { d: "M18 9h.01", fill: "none" }, { r: "spin", d: 0.1, a: 90, o: [16, 8] }],
  ],
});
