import { icon } from "../icon.js";

export const CloudDownload = icon("CloudDownload", "cloud-download", {
  nodes: [
    ["path", { d: "M12 13v8l-4-4" }, { r: "bounce", d: 0.05, y: 1, a: 2, o: [12, 17] }],
    ["path", { d: "m12 21 4-4" }, { r: "bounce", d: 0.05, y: 1, a: 2, o: [12, 17] }],
    ["path", { d: "M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284" }, { r: "float", a: 1, o: [12.001, 9.642] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8.13 4.13L11 4.38L11.88 4.88L12.25 5.25L13 5.63L13.5 6.13L14.75 8.38L15.5 9L17.63 9L17.75 9.13L18.75 9.25L19 9.5L19.5 9.63L20.38 10.5L20.5 11L20.88 11.5L20.88 12.38L21 12.63L20.88 12.75L20.75 13.75L20.25 14.63L19.13 15.63L19.13 12L19 11.88L19 11.38L18.75 10.88L18.13 10.25L17 9.88L7 9.88L6.88 10L6.38 10L5.88 10.25L5.25 10.88L5 11.38L5 11.88L4.88 12L4.88 14.25L3.5 12.25L3.25 10.38L3.13 10.25L3.13 9.25L3.75 7.63L3.75 7.25L4.25 6.5L5.75 5L7.38 4.5Z",
      },
      { r: "float", a: 1, o: [12.001, 9.642] },
    ],
    ["path", { d: "M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284", fill: "none" }, { r: "float", a: 1, o: [12.001, 9.642] }],
    ["path", { d: "M12 13v8l-4-4", fill: "none" }, { r: "bounce", d: 0.05, y: 1, a: 2, o: [12, 17] }],
    ["path", { d: "m12 21 4-4", fill: "none" }, { r: "bounce", d: 0.05, y: 1, a: 2, o: [12, 17] }],
  ],
});
