import { icon } from "../icon.js";

// Drawn after Simple Icons "matterdotjs" (CC0-1.0). Matter.js is a trademark of its owner.
export const BrandMatterJs = icon("BrandMatterJs", "brand-matter-js", {
  nodes: [
    ["path", { d: "M3 20.5l4.5-8 4.5 8z" }, { r: "press", a: 0.05, o: [7.5, 20.5] }],
    ["rect", { x: "14", y: "13.5", width: "7", height: "7", rx: "1" }, { r: "wobble", a: 6, o: [17.5, 20.5] }],
    ["circle", { cx: "12", cy: "6", r: "3" }, { r: "drop", x: 0, y: -1, a: 3 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 4L13.13 4.38L13.63 4.88L14 6L13.63 7.13L13.13 7.63L12 8L10.88 7.63L10.38 7.13L10 6L10.38 4.88L10.88 4.38Z" }, { r: "drop", x: 0, y: -1, a: 3 }],
    ["path", { d: "M7.5 14.5L10.25 19.5L4.75 19.5Z" }, { r: "press", a: 0.05, o: [7.5, 20.5] }],
    ["path", { d: "M15 14.5L20 14.5L20 19.5L15 19.5Z" }, { r: "wobble", a: 6, o: [17.5, 20.5] }],
    ["path", { d: "M3 20.5l4.5-8 4.5 8z", fill: "none" }, { r: "press", a: 0.05, o: [7.5, 20.5] }],
    ["rect", { x: "14", y: "13.5", width: "7", height: "7", rx: "1", fill: "none" }, { r: "wobble", a: 6, o: [17.5, 20.5] }],
    ["circle", { cx: "12", cy: "6", r: "3", fill: "none" }, { r: "drop", x: 0, y: -1, a: 3 }],
  ],
});
