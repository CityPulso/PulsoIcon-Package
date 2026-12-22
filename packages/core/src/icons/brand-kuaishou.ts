import { icon } from "../icon.js";

// Drawn after Simple Icons "kuaishou" (CC0-1.0). Kuaishou is a trademark of its owner.
export const BrandKuaishou = icon("BrandKuaishou", "brand-kuaishou", {
  nodes: [
    ["circle", { cx: "9", cy: "6", r: "3" }, { r: "turn", a: 90, o: [9, 6] }],
    ["circle", { cx: "15.5", cy: "6.5", r: "2.5" }, { r: "turn", d: 0.05, a: 90, o: [15.5, 6.5] }],
    ["rect", { x: "5.5", y: "12", width: "10", height: "8", rx: "2.5" }],
    ["path", { d: "M15.5 15l4-2v6l-4-2" }, { r: "pop", d: 0.15, o: [17.5, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 4L10.13 4.38L10.63 4.88L11 6L10.63 7.13L10.13 7.63L9 8L7.88 7.63L7.38 7.13L7 6L7.38 4.88L7.88 4.38Z" }, { r: "turn", a: 90, o: [9, 6] }],
    ["path", { d: "M15.5 5L16.5 5.38L17 6.5L16.63 7.5L15.5 8L14.5 7.63L14 6.5L14.38 5.5Z" }, { r: "turn", d: 0.05, a: 90, o: [15.5, 6.5] }],
    ["path", { d: "M6.5 13L14.5 13L14.5 19L6.5 19Z" }],
    ["circle", { cx: "9", cy: "6", r: "3", fill: "none" }, { r: "turn", a: 90, o: [9, 6] }],
    ["path", { d: "M12 6L11.86 6.69" }, { r: "turn", a: 90, o: [9, 6] }, "cut"],
    ["circle", { cx: "15.5", cy: "6.5", r: "2.5", fill: "none" }, { r: "turn", d: 0.05, a: 90, o: [15.5, 6.5] }],
    ["path", { d: "M13.05 6.74L13 6.5L13.19 5.54" }, { r: "turn", d: 0.05, a: 90, o: [15.5, 6.5] }, "cut"],
    ["rect", { x: "5.5", y: "12", width: "10", height: "8", rx: "2.5", fill: "none" }],
    ["path", { d: "M15.5 15l4-2v6l-4-2", fill: "none" }, { r: "pop", d: 0.15, o: [17.5, 16] }],
  ],
});
