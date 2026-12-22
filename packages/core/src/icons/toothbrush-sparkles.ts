import { icon } from "../icon.js";

export const ToothbrushSparkles = icon("ToothbrushSparkles", "toothbrush-sparkles", {
  nodes: [
    ["path", { d: "M10 3H8" }, { r: "twinkle", d: 0.1, o: [9, 3] }],
    ["path", { d: "M14.586 11.414 22 4" }, { r: "shake", a: 1.5, o: [12, 12] }],
    ["path", { d: "M15 11a8 8 0 01-.429.4" }, { r: "fade", o: [14.786, 11.2] }],
    ["path", { d: "m2 22 7-7c1.857-1.857 3.714-1.99 5.571-3.6l-1.985-1.986A2 2 0 0114 6a2 2 0 012-2 2 2 0 013.262-1.552l2.152 2.138" }, { r: "shake", a: 1.5, o: [12, 12] }],
    ["path", { d: "M20 15v4" }, { r: "twinkle", d: 0.14, o: [20, 17] }],
    ["path", { d: "M22 17h-4" }, { r: "twinkle", d: 0.18, o: [20, 17] }],
    ["path", { d: "M4 5v4" }, { r: "twinkle", d: 0.22, o: [4, 7] }],
    ["path", { d: "M6 7H2" }, { r: "twinkle", d: 0.26, o: [4, 7] }],
    ["path", { d: "M9 2v2" }, { r: "twinkle", d: 0.3, o: [9, 3] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M17.88 3L18.5 3.13L20 4.63L14.63 10L13.13 8.5L13 8.13L13.13 7.5L13.5 7.13L14.5 6.88L15 6.25L15.13 5.5L15.5 5.13L16.5 4.88L17 4.25L17.13 3.5Z" },
      { r: "shake", a: 1.5, o: [12, 12] },
    ],
    ["path", { d: "M10 3H8", fill: "none" }, { r: "twinkle", d: 0.1, o: [9, 3] }],
    ["path", { d: "M14.586 11.414 22 4", fill: "none" }, { r: "shake", a: 1.5, o: [12, 12] }],
    ["path", { d: "M15 11a8 8 0 01-.429.4", fill: "none" }, { r: "fade", o: [14.786, 11.2] }],
    [
      "path",
      { d: "m2 22 7-7c1.857-1.857 3.714-1.99 5.571-3.6l-1.985-1.986A2 2 0 0114 6a2 2 0 012-2 2 2 0 013.262-1.552l2.152 2.138", fill: "none" },
      { r: "shake", a: 1.5, o: [12, 12] },
    ],
    ["path", { d: "M20 15v4", fill: "none" }, { r: "twinkle", d: 0.14, o: [20, 17] }],
    ["path", { d: "M22 17h-4", fill: "none" }, { r: "twinkle", d: 0.18, o: [20, 17] }],
    ["path", { d: "M4 5v4", fill: "none" }, { r: "twinkle", d: 0.22, o: [4, 7] }],
    ["path", { d: "M6 7H2", fill: "none" }, { r: "twinkle", d: 0.26, o: [4, 7] }],
    ["path", { d: "M9 2v2", fill: "none" }, { r: "twinkle", d: 0.3, o: [9, 3] }],
  ],
});
