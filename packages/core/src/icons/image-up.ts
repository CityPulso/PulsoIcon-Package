import { icon } from "../icon.js";

export const ImageUp = icon("ImageUp", "image-up", {
  nodes: [
    ["path", { d: "M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "m14 19.5 3-3 3 3" }, { r: "bounce", d: 0.15, y: -1, a: 2, o: [17, 19.25] }],
    ["path", { d: "M17 22v-5.5" }, { r: "bounce", d: 0.15, y: -1, a: 2, o: [17, 19.25] }],
    ["circle", { cx: "9", cy: "9", r: "2" }, { r: "rise", d: 0.1, o: [9, 9] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M4.88 4L19.13 4L19.5 4.13L19.88 4.5L20 4.88L20 12.63L18.13 10.75L17.38 10.38L15.63 10.38L14.88 10.75L5.63 20L4.5 19.88L4.13 19.5L4 19.13L4 4.88L4.13 4.5L4.5 4.13Z" },
      { r: "press", a: 0.04, o: [12, 12] },
    ],
    ["path", { d: "M9 8L9.63 8.25L10 9L9.75 9.63L9 10L8.38 9.75L8 9L8.25 8.38Z" }, { r: "rise", d: 0.1, o: [9, 9] }],
    ["path", { d: "M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M6.87 20.13L6.52 20.48" }, { r: "press", a: 0.04, o: [12, 12] }, "cut"],
    ["path", { d: "m14 19.5 3-3 3 3", fill: "none" }, { r: "bounce", d: 0.15, y: -1, a: 2, o: [17, 19.25] }],
    ["path", { d: "M17 22v-5.5", fill: "none" }, { r: "bounce", d: 0.15, y: -1, a: 2, o: [17, 19.25] }],
    ["circle", { cx: "9", cy: "9", r: "2" }, { r: "rise", d: 0.1, o: [9, 9] }, "cut"],
  ],
});
