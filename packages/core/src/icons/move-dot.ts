import { icon } from "../icon.js";

export const MoveDot = icon("MoveDot", "move-dot", {
  nodes: [
    ["path", { d: "m9 5 3-3 3 3" }, { r: "slide", y: -1, a: 1.5, o: [12, 3.5] }],
    ["path", { d: "m9 19 3 3 3-3" }, { r: "slide", y: 1, a: 1.5, o: [12, 20.5] }],
    ["path", { d: "m5 9-3 3 3 3" }, { r: "slide", x: -1, a: 1.5, o: [3.5, 12] }],
    ["path", { d: "m19 9 3 3-3 3" }, { r: "slide", x: 1, a: 1.5, o: [20.5, 12] }],
    ["circle", { cx: "12", cy: "12", r: "2" }, { r: "pop", d: 0.1, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 11L12.63 11.25L13 12L12.75 12.63L12 13L11.38 12.75L11 12L11.25 11.38Z" }, { r: "pop", d: 0.1, o: [12, 12] }],
    ["path", { d: "m9 5 3-3 3 3", fill: "none" }, { r: "slide", y: -1, a: 1.5, o: [12, 3.5] }],
    ["path", { d: "m9 19 3 3 3-3", fill: "none" }, { r: "slide", y: 1, a: 1.5, o: [12, 20.5] }],
    ["path", { d: "m5 9-3 3 3 3", fill: "none" }, { r: "slide", x: -1, a: 1.5, o: [3.5, 12] }],
    ["path", { d: "m19 9 3 3-3 3", fill: "none" }, { r: "slide", x: 1, a: 1.5, o: [20.5, 12] }],
    ["circle", { cx: "12", cy: "12", r: "2", fill: "none" }, { r: "pop", d: 0.1, o: [12, 12] }],
  ],
});
