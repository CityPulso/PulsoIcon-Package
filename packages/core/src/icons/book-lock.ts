import { icon } from "../icon.js";

export const BookLock = icon("BookLock", "book-lock", {
  nodes: [
    ["path", { d: "M18 6V4a2 2 0 1 0-4 0v2" }, { r: "lift", d: 0.1, o: [16, 4] }],
    ["path", { d: "M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["rect", { x: "12", y: "6", width: "8", height: "5", rx: "1" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13 7L19 7L19 10L13 10Z" }],
    ["path", { d: "M6.5 18L19 18L19 21L6.5 21L5.5 20.63L5 19.5L5.38 18.5Z" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M18 6V4a2 2 0 1 0-4 0v2" }, { r: "lift", d: 0.1, o: [16, 4] }, "line"],
    ["path", { d: "M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M4.6 17.93L4.93 17.6" }, { r: "press", a: 0.05, o: [12, 12] }, "cut"],
    ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["rect", { x: "12", y: "6", width: "8", height: "5", rx: "1", fill: "none" }],
  ],
});
