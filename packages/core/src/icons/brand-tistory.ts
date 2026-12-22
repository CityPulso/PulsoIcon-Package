import { icon } from "../icon.js";

// Drawn after Simple Icons "tistory" (CC0-1.0). Tistory is a trademark of its owner.

export const BrandTistory = icon("BrandTistory", "brand-tistory", {
  nodes: [
    ["circle", { cx: "5", cy: "5", r: "2" }, { r: "pop", o: [5, 5] }],
    ["circle", { cx: "12", cy: "5", r: "2" }, { r: "pop", d: 0.07, o: [12, 5] }],
    ["circle", { cx: "19", cy: "5", r: "2" }, { r: "pop", d: 0.14, o: [19, 5] }],
    ["circle", { cx: "12", cy: "12", r: "2" }, { r: "pop", d: 0.21, o: [12, 12] }],
    ["circle", { cx: "12", cy: "19", r: "2" }, { r: "pop", d: 0.28, o: [12, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 4L5.63 4.25L6 5L5.75 5.63L5 6L4.38 5.75L4 5L4.25 4.38Z" }, { r: "pop", o: [5, 5] }],
    ["path", { d: "M12 4L12.63 4.25L13 5L12.75 5.63L12 6L11.38 5.75L11 5L11.25 4.38Z" }, { r: "pop", d: 0.07, o: [12, 5] }],
    ["path", { d: "M19 4L19.63 4.25L20 5L19.75 5.63L19 6L18.38 5.75L18 5L18.25 4.38Z" }, { r: "pop", d: 0.14, o: [19, 5] }],
    ["path", { d: "M12 11L12.63 11.25L13 12L12.75 12.63L12 13L11.38 12.75L11 12L11.25 11.38Z" }, { r: "pop", d: 0.21, o: [12, 12] }],
    ["path", { d: "M12 18L12.63 18.25L13 19L12.75 19.63L12 20L11.38 19.75L11 19L11.25 18.38Z" }, { r: "pop", d: 0.28, o: [12, 19] }],
    ["circle", { cx: "5", cy: "5", r: "2", fill: "none" }, { r: "pop", o: [5, 5] }],
    ["circle", { cx: "12", cy: "5", r: "2", fill: "none" }, { r: "pop", d: 0.07, o: [12, 5] }],
    ["circle", { cx: "19", cy: "5", r: "2", fill: "none" }, { r: "pop", d: 0.14, o: [19, 5] }],
    ["circle", { cx: "12", cy: "12", r: "2", fill: "none" }, { r: "pop", d: 0.21, o: [12, 12] }],
    ["circle", { cx: "12", cy: "19", r: "2", fill: "none" }, { r: "pop", d: 0.28, o: [12, 19] }],
  ],
});
