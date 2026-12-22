import { icon } from "../icon.js";

export const NotebookDot = icon("NotebookDot", "notebook-dot", {
  nodes: [
    ["path", { d: "M16 11.75V22" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M2 10h4" }, { r: "growX", d: 0.09, o: [2, 12] }],
    ["path", { d: "M2 14h4" }, { r: "growX", d: 0.13, o: [2, 12] }],
    ["path", { d: "M2 18h4" }, { r: "growX", d: 0.17, o: [2, 12] }],
    ["path", { d: "M2 6h4" }, { r: "growX", d: 0.05, o: [2, 12] }],
    ["path", { d: "M20 11.75V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h5.65" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["circle", { cx: "18", cy: "5", r: "3" }, { r: "pop", d: 0.15, o: [18, 5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.88 3L11.88 3L11.88 9L12 9.13L12 9.63L12.25 10.13L12.88 10.75L13.38 11L15.25 11.13L15 11.5L15 21L5.88 21L5.5 20.88L5.13 20.5L5 20.13L5 19L6.25 19L7 18.25L7 17.75L6.5 17.13L6.25 17L5 17L5 15L6.25 15L7 14.25L7 13.75L6.5 13.13L6.25 13L5 13L5 11L6.25 11L7 10.25L7 9.75L6.5 9.13L6.25 9L5 9L5 7L6.25 7L7 6.25L7 5.75L6.5 5.13L6.25 5L5 5L5 3.88L5.13 3.5L5.5 3.13Z",
      },
      { r: "press", a: 0.04, o: [12, 22] },
    ],
    ["path", { d: "M16.75 11.13L19.25 11.13L19 11.5L19 20.13L18.88 20.5L18.5 20.88L18.13 21L17 21L17 11.5Z" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M16 11.75V22" }, { r: "press", a: 0.04, o: [12, 22] }, "cut"],
    ["path", { d: "M2 10h4" }, { r: "growX", d: 0.09, o: [2, 12] }, "line"],
    ["path", { d: "M2 14h4" }, { r: "growX", d: 0.13, o: [2, 12] }, "line"],
    ["path", { d: "M2 18h4" }, { r: "growX", d: 0.17, o: [2, 12] }, "line"],
    ["path", { d: "M2 6h4" }, { r: "growX", d: 0.05, o: [2, 12] }, "line"],
    ["path", { d: "M20 11.75V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h5.65", fill: "none" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["circle", { cx: "18", cy: "5", r: "3" }, { r: "pop", d: 0.15, o: [18, 5] }],
  ],
});
