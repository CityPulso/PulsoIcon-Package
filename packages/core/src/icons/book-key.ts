import { icon } from "../icon.js";

export const BookKey = icon("BookKey", "book-key", {
  nodes: [
    ["path", { d: "M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M17 2v6" }, { r: "turn", d: 0.1, a: 30, o: [17, 10] }],
    ["path", { d: "M17 4h2" }, { r: "turn", d: 0.1, a: 30, o: [17, 10] }],
    ["path", { d: "M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["circle", { cx: "17", cy: "10", r: "2" }, { r: "turn", d: 0.1, a: 30, o: [17, 10] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.5 18L19 18L19 21L6.5 21L5.5 20.63L5 19.5L5.38 18.5Z" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M17 2v6", fill: "none" }, { r: "turn", d: 0.1, a: 30, o: [17, 10] }],
    ["path", { d: "M17 4h2", fill: "none" }, { r: "turn", d: 0.1, a: 30, o: [17, 10] }],
    ["path", { d: "M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M4.6 17.93L4.93 17.6" }, { r: "press", a: 0.05, o: [12, 12] }, "cut"],
    ["circle", { cx: "17", cy: "10", r: "2", fill: "none" }, { r: "turn", d: 0.1, a: 30, o: [17, 10] }],
  ],
});
