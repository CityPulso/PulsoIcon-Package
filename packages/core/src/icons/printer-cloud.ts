import { icon } from "../icon.js";

export const PrinterCloud = icon("PrinterCloud", "printer-cloud", {
  nodes: [
    ["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1" }, { r: "press", a: 0.04, o: [12, 10] }],
    ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" }, { r: "press", a: 0.04, o: [12, 10] }],
    ["path", { d: "M9.5 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h3.5" }, { r: "slide", d: 0.05, y: 1, a: 1.5, o: [8, 18] }],
    ["path", { d: "M19.75 22H15.5a3.5 3.5 0 1 1 3.355-4.5h.895a2.25 2.25 0 1 1 0 4.5z" }, { r: "float", d: 0.1, a: 1, o: [17.5, 18.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 3L17 3L17 8L7 8Z" }, { r: "press", a: 0.04, o: [12, 10] }],
    [
      "path",
      {
        d: "M15 16.13L16 16.13L16.88 16.63L17.13 16.63L17.75 17.75L18.63 18.5L19.75 18.5L20.5 18.75L20.75 19L21 19.75L20.75 20.5L20.5 20.75L19.75 21L15.63 21L14.63 20.63L14.25 20.63L13.25 19.5L13.13 18L13.5 17.38L13.5 17.13L14.5 16.25L14.88 16.25Z",
      },
      { r: "float", d: 0.1, a: 1, o: [17.5, 18.5] },
    ],
    ["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1", fill: "none" }, { r: "press", a: 0.04, o: [12, 10] }],
    ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", fill: "none" }, { r: "press", a: 0.04, o: [12, 10] }],
    ["path", { d: "M9.5 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h3.5", fill: "none" }, { r: "slide", d: 0.05, y: 1, a: 1.5, o: [8, 18] }],
    ["path", { d: "M19.75 22H15.5a3.5 3.5 0 1 1 3.355-4.5h.895a2.25 2.25 0 1 1 0 4.5z", fill: "none" }, { r: "float", d: 0.1, a: 1, o: [17.5, 18.5] }],
  ],
});
