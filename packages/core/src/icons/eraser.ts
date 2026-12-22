import { icon } from "../icon.js";

export const Eraser = icon("Eraser", "eraser", {
  svg: { r: "shake", a: 1.5 },
  nodes: [
    ["path", { d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" }],
    ["path", { d: "m5.082 11.09 8.828 8.828" }, { r: "fade", d: 0.1, o: [9.496, 15.504] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13.88 4L14.5 4.13L20.88 10.5L21 10.88L20.88 11.5L13.88 18.5L6.5 11.13L13.5 4.13Z" }],
    ["path", { d: "M5.13 12.5L12.5 19.88L12.38 20L7.75 20L3.13 15.5L3 15.13L3.13 14.5Z" }],
    ["path", { d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21", fill: "none" }],
    ["path", { d: "m5.082 11.09 8.828 8.828" }, { r: "fade", d: 0.1, o: [9.496, 15.504] }, "cut"],
  ],
});
