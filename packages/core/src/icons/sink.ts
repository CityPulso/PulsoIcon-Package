import { icon } from "../icon.js";

export const Sink = icon("Sink", "sink", {
  nodes: [
    ["path", { d: "M2 12h20" }],
    ["path", { d: "M4 12v2a6 6 0 0 0 6 6h4a6 6 0 0 0 6-6v-2" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M8 12V6a3 3 0 0 1 6 0v.5" }, { r: "turn", a: -6, o: [8, 12] }],
    ["path", { d: "M14 10v.01" }, { r: "drop", d: 0.1, a: 2, o: [14, 10] }],
    ["path", { d: "M5 9h3" }, { r: "turn", a: -6, o: [8, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5 13L19 13L19 14.38L18.88 14.5L18.88 15.13L18.63 15.88L18 17L17 18L15.88 18.63L15.13 18.88L14.5 18.88L14.38 19L9.63 19L9.5 18.88L8.88 18.88L7.38 18.25L6 17L5.38 15.88L5.13 15.13Z",
      },
      { r: "press", a: 0.04, o: [12, 20] },
    ],
    ["path", { d: "M2 12h20", fill: "none" }],
    ["path", { d: "M4 12v2a6 6 0 0 0 6 6h4a6 6 0 0 0 6-6v-2", fill: "none" }, { r: "press", a: 0.04, o: [12, 20] }],
    ["path", { d: "M8 12V6a3 3 0 0 1 6 0v.5" }, { r: "turn", a: -6, o: [8, 12] }, "line"],
    ["path", { d: "M14 10v.01", fill: "none" }, { r: "drop", d: 0.1, a: 2, o: [14, 10] }],
    ["path", { d: "M5 9h3", fill: "none" }, { r: "turn", a: -6, o: [8, 12] }],
  ],
});
