import { icon } from "../icon.js";

// Drawn after Simple Icons "lvgl" (CC0-1.0). LVGL is a trademark of its owner.
export const BrandLvgl = icon("BrandLvgl", "brand-lvgl", {
  nodes: [
    ["rect", { x: "3", y: "3", width: "8", height: "8", rx: "1.5" }, { r: "pop", d: 0, o: [7, 7] }],
    ["rect", { x: "3", y: "13", width: "8", height: "8", rx: "1.5" }, { r: "pop", d: 0.08, o: [7, 17] }],
    ["rect", { x: "13", y: "13", width: "8", height: "8", rx: "1.5" }, { r: "pop", d: 0.16, o: [17, 17] }],
    ["circle", { cx: "17", cy: "7", r: "2" }, { r: "bounce", d: 0.25, x: 0, y: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 4L10 4L10 10L4 10Z" }, { r: "pop", d: 0, o: [7, 7] }],
    ["path", { d: "M4 14L10 14L10 20L4 20Z" }, { r: "pop", d: 0.08, o: [7, 17] }],
    ["path", { d: "M14 14L20 14L20 20L14 20Z" }, { r: "pop", d: 0.16, o: [17, 17] }],
    ["rect", { x: "3", y: "3", width: "8", height: "8", rx: "1.5", fill: "none" }, { r: "pop", d: 0, o: [7, 7] }],
    ["path", { d: "M10.25 11L3.75 11" }, { r: "pop", d: 0, o: [7, 7] }, "cut"],
    ["rect", { x: "3", y: "13", width: "8", height: "8", rx: "1.5", fill: "none" }, { r: "pop", d: 0.08, o: [7, 17] }],
    ["path", { d: "M3.75 13L10.25 13" }, { r: "pop", d: 0.08, o: [7, 17] }, "cut"],
    ["path", { d: "M11 13.75L11 20.25" }, { r: "pop", d: 0.08, o: [7, 17] }, "cut"],
    ["rect", { x: "13", y: "13", width: "8", height: "8", rx: "1.5", fill: "none" }, { r: "pop", d: 0.16, o: [17, 17] }],
    ["path", { d: "M13 20.25L13 13.75" }, { r: "pop", d: 0.16, o: [17, 17] }, "cut"],
    ["circle", { cx: "17", cy: "7", r: "2", fill: "none" }, { r: "bounce", d: 0.25, x: 0, y: -1, a: 1.5 }],
  ],
});
