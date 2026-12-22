import { icon } from "../icon.js";

export const BrandWindows = icon("BrandWindows", "brand-windows", {
  nodes: [
    ["rect", { x: "3", y: "3", width: "8", height: "8", rx: "1" }, { r: "pop", o: [7, 7] }],
    ["rect", { x: "13", y: "3", width: "8", height: "8", rx: "1" }, { r: "pop", d: 0.06, o: [17, 7] }],
    ["rect", { x: "3", y: "13", width: "8", height: "8", rx: "1" }, { r: "pop", d: 0.12, o: [7, 17] }],
    ["rect", { x: "13", y: "13", width: "8", height: "8", rx: "1" }, { r: "pop", d: 0.18, o: [17, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 4L10 4L10 10L4 10Z" }, { r: "pop", o: [7, 7] }],
    ["path", { d: "M14 4L20 4L20 10L14 10Z" }, { r: "pop", d: 0.06, o: [17, 7] }],
    ["path", { d: "M4 14L10 14L10 20L4 20Z" }, { r: "pop", d: 0.12, o: [7, 17] }],
    ["path", { d: "M14 14L20 14L20 20L14 20Z" }, { r: "pop", d: 0.18, o: [17, 17] }],
    ["rect", { x: "3", y: "3", width: "8", height: "8", rx: "1", fill: "none" }, { r: "pop", o: [7, 7] }],
    ["path", { d: "M11 3.75L11 10.25" }, { r: "pop", o: [7, 7] }, "cut"],
    ["path", { d: "M10.25 11L3.75 11" }, { r: "pop", o: [7, 7] }, "cut"],
    ["rect", { x: "13", y: "3", width: "8", height: "8", rx: "1", fill: "none" }, { r: "pop", d: 0.06, o: [17, 7] }],
    ["path", { d: "M20.25 11L13.75 11" }, { r: "pop", d: 0.06, o: [17, 7] }, "cut"],
    ["path", { d: "M13 10.25L13 3.75" }, { r: "pop", d: 0.06, o: [17, 7] }, "cut"],
    ["rect", { x: "3", y: "13", width: "8", height: "8", rx: "1", fill: "none" }, { r: "pop", d: 0.12, o: [7, 17] }],
    ["path", { d: "M3.75 13L10.25 13" }, { r: "pop", d: 0.12, o: [7, 17] }, "cut"],
    ["path", { d: "M11 13.75L11 20.25" }, { r: "pop", d: 0.12, o: [7, 17] }, "cut"],
    ["rect", { x: "13", y: "13", width: "8", height: "8", rx: "1", fill: "none" }, { r: "pop", d: 0.18, o: [17, 17] }],
    ["path", { d: "M13.75 13L20.25 13" }, { r: "pop", d: 0.18, o: [17, 17] }, "cut"],
    ["path", { d: "M13 20.25L13 13.75" }, { r: "pop", d: 0.18, o: [17, 17] }, "cut"],
  ],
});
