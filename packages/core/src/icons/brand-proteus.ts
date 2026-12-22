import { icon } from "../icon.js";

// Drawn after Simple Icons "proteus" (CC0-1.0). Proteus is a trademark of its owner.
export const BrandProteus = icon("BrandProteus", "brand-proteus", {
  nodes: [
    ["circle", { cx: "12", cy: "12", r: "5.5" }, { r: "press", a: 0.06, o: [12, 12] }],
    ["path", { d: "M6.5 12h11" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M21.4 8.58A10 3.5 -20 1 0 2.6 15.42A10 3.5 -20 1 0 21.4 8.58" }, { r: "spin", d: 0.05, a: 360, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M17.63 8.25L19.75 8.5L20.25 8.88L20.13 9.75L18.5 11.38L18.38 11.38L18.13 9.63L17.25 8.38Z" }, { r: "spin", d: 0.05, a: 360, o: [12, 12] }],
    ["path", { d: "M14.63 8.63L14.88 8.63L15.25 8.88L15.38 9.25L16.13 10.25L16.25 11L8.13 11L9.75 10.38L11.13 9.63L12.88 9.25Z" }, { r: "spin", d: 0.05, a: 360, o: [12, 12] }],
    ["path", { d: "M5.5 12.63L5.63 12.63L5.88 14.38L6.75 15.63L6.13 15.75L6 15.63L4.25 15.5L3.75 15.13L3.88 14.25Z" }, { r: "spin", d: 0.05, a: 360, o: [12, 12] }],
    ["path", { d: "M7.75 13L15.88 13L14.25 13.63L12.88 14.38L11.13 14.75L9.38 15.38L9.13 15.38L8.75 15.13L8.63 14.75L7.88 13.75Z" }, { r: "spin", d: 0.05, a: 360, o: [12, 12] }],
    ["circle", { cx: "12", cy: "12", r: "5.5" }, { r: "press", a: 0.06, o: [12, 12] }, "line"],
    ["path", { d: "M6.5 12h11" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M21.4 8.58A10 3.5 -20 1 0 2.6 15.42A10 3.5 -20 1 0 21.4 8.58", fill: "none" }, { r: "spin", d: 0.05, a: 360, o: [12, 12] }],
    ["path", { d: "M14.26 7.72L10.81 8.71L7.3 10.27" }, { r: "spin", d: 0.05, a: 360, o: [12, 12] }, "cut"],
    ["path", { d: "M9.74 16.28L13.19 15.29L16.7 13.73" }, { r: "spin", d: 0.05, a: 360, o: [12, 12] }, "cut"],
  ],
});
