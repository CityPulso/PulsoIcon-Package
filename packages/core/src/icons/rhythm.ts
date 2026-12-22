import { icon } from "../icon.js";

export const Rhythm = icon("Rhythm", "rhythm", {
  nodes: [
    ["path", { d: "M7 17V4h12v13" }, { r: "press", a: 0.04, o: [13, 10] }],
    ["path", { d: "M13 17V4" }, { r: "press", a: 0.04, o: [13, 10] }],
    ["circle", { cx: "5", cy: "17", r: "2" }, { r: "bounce", y: -1, a: 1.5, o: [5, 17] }],
    ["circle", { cx: "11", cy: "17", r: "2" }, { r: "bounce", d: 0.12, y: -1, a: 1.5, o: [11, 17] }],
    ["circle", { cx: "17", cy: "17", r: "2" }, { r: "bounce", d: 0.24, y: -1, a: 1.5, o: [17, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 16L5.63 16.25L6 17L5.75 17.63L5 18L4.38 17.75L4 17L4.25 16.38Z" }, { r: "bounce", y: -1, a: 1.5, o: [5, 17] }],
    ["path", { d: "M11 16L11.63 16.25L12 17L11.75 17.63L11 18L10.38 17.75L10 17L10.25 16.38Z" }, { r: "bounce", d: 0.12, y: -1, a: 1.5, o: [11, 17] }],
    ["path", { d: "M17 16L17.63 16.25L18 17L17.75 17.63L17 18L16.38 17.75L16 17L16.25 16.38Z" }, { r: "bounce", d: 0.24, y: -1, a: 1.5, o: [17, 17] }],
    ["path", { d: "M7 17V4h12v13" }, { r: "press", a: 0.04, o: [13, 10] }, "line"],
    ["path", { d: "M13 17V4", fill: "none" }, { r: "press", a: 0.04, o: [13, 10] }],
    ["circle", { cx: "5", cy: "17", r: "2", fill: "none" }, { r: "bounce", y: -1, a: 1.5, o: [5, 17] }],
    ["path", { d: "M6.09 15.37L6.41 15.59L6.52 15.75" }, { r: "bounce", y: -1, a: 1.5, o: [5, 17] }, "cut"],
    ["circle", { cx: "11", cy: "17", r: "2", fill: "none" }, { r: "bounce", d: 0.12, y: -1, a: 1.5, o: [11, 17] }],
    ["path", { d: "M12.09 15.37L12.41 15.59L12.52 15.75" }, { r: "bounce", d: 0.12, y: -1, a: 1.5, o: [11, 17] }, "cut"],
    ["circle", { cx: "17", cy: "17", r: "2", fill: "none" }, { r: "bounce", d: 0.24, y: -1, a: 1.5, o: [17, 17] }],
    ["path", { d: "M18.09 15.37L18.41 15.59L18.52 15.75" }, { r: "bounce", d: 0.24, y: -1, a: 1.5, o: [17, 17] }, "cut"],
  ],
});
