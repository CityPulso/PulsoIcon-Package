import { icon } from "../icon.js";

export const Luggage = icon("Luggage", "luggage", {
  nodes: [
    ["path", { d: "M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }],
    ["path", { d: "M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }],
    ["path", { d: "M10 20h4" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }],
    ["circle", { cx: "16", cy: "20", r: "2" }, { r: "roll", x: 1, a: 1.5, o: [16, 20] }],
    ["circle", { cx: "8", cy: "20", r: "2" }, { r: "roll", x: 1, a: 1.5, o: [8, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.88 3L14.13 3L14.5 3.13L14.88 3.5L15 3.88L15 5L9 5L9 3.88L9.13 3.5L9.5 3.13Z" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }],
    ["path", { d: "M5.88 7L7 7L7 17.13L6.13 17.63L5.63 18.13L5.38 18.63L5.25 18.63L5 18.13L5 7.88L5.13 7.5L5.5 7.13Z" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }],
    ["path", { d: "M9 7L15 7L15 17.13L14.13 17.63L13.63 18.13L13.13 19L10.88 19L10.38 18.13L9.88 17.63L9 17.13Z" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }],
    ["path", { d: "M17 7L18.13 7L18.5 7.13L18.88 7.5L19 7.88L19 18.13L18.75 18.63L18.63 18.63L18.38 18.13L17.88 17.63L17 17.13Z" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }],
    ["path", { d: "M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2", fill: "none" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }],
    ["path", { d: "M8.25 6L15.75 6" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }, "cut"],
    ["path", { d: "M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14", fill: "none" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }],
    ["path", { d: "M8 17.5L8 6.25" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }, "cut"],
    ["path", { d: "M16 6.25L16 17.5" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }, "cut"],
    ["path", { d: "M10 20h4", fill: "none" }, { r: "slide", x: 1, a: 1.5, o: [12, 11] }],
    ["circle", { cx: "16", cy: "20", r: "2", fill: "none" }, { r: "roll", x: 1, a: 1.5, o: [16, 20] }],
    ["circle", { cx: "8", cy: "20", r: "2", fill: "none" }, { r: "roll", x: 1, a: 1.5, o: [8, 20] }],
  ],
});
