import { icon } from "../icon.js";

export const CloudCheck = icon("CloudCheck", "cloud-check", {
  nodes: [
    ["path", { d: "m17 15-5.5 5.5L9 18" }, { r: "drawBack", d: 0.15, o: [13, 17.75] }],
    ["path", { d: "M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327" }, { r: "float", a: 1.5, o: [12, 9.535] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7.88 4.13L10.63 4.25L13 5.63L13.38 6L14.63 8.25L15.5 9L18.5 9.13L19.5 9.63L20.5 10.75L20.75 11.25L20.75 11.63L21 12L20.88 13.38L20.13 14.88L20.13 14L19.75 12.88L19.13 12.25L18 11.88L8 11.88L7.88 12L7.38 12L6.88 12.25L6.25 12.88L5.88 14L5.88 15L5.25 14.5L4 13.25L3.88 12.63L3.38 11.5L3.38 11.13L3.13 10.75L3.13 9.88L3.25 9.75L3.5 7.63L5.38 5.25L6.5 4.88Z",
      },
      { r: "float", a: 1.5, o: [12, 9.535] },
    ],
    ["path", { d: "M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327", fill: "none" }, { r: "float", a: 1.5, o: [12, 9.535] }],
    ["path", { d: "m17 15-5.5 5.5L9 18", fill: "none" }, { r: "drawBack", d: 0.15, o: [13, 17.75] }],
  ],
});
