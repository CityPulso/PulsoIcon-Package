import { icon } from "../icon.js";

// Adapted from Tabler Icons "school-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SchoolOff = icon("SchoolOff", "school-off", {
  nodes: [
    ["path", { d: "M22 9l-10 -4l-2.136 .854m-2.864 1.146l-5 2l10 4l.697 -.279m2.878 -1.151l6.425 -2.57v6" }, { r: "lift", y: -1, a: 1.5, o: [12, 9] }],
    ["path", { d: "M6 10.6v5.4c0 1.657 2.686 3 6 3c2.334 0 4.357 -.666 5.35 -1.64m.65 -3.36v-3.4" }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.63 8.25L6.88 8.25L9.5 10.88L8.38 10.38L7.75 10.25L7.13 9.88L6.5 9.75L5.88 9.38L4.63 9L5.25 8.88Z" }, { r: "lift", y: -1, a: 1.5, o: [12, 9] }],
    [
      "path",
      {
        d: "M7 12.13L11.63 14L12.38 14L12.5 13.88L15.75 17.25L14.38 17.75L13 17.88L12.88 18L11 18L10.88 17.88L10.25 17.88L10.13 17.75L9.25 17.63L8.25 17.25L7.63 16.88L7.13 16.38L7 16Z",
      },
    ],
    ["path", { d: "M22 9l-10 -4l-2.136 .854m-2.864 1.146l-5 2l10 4l.697 -.279m2.878 -1.151l6.425 -2.57v6", fill: "none" }, { r: "lift", y: -1, a: 1.5, o: [12, 9] }],
    ["path", { d: "M6.32 10.73L12 13L12.17 12.93" }, { r: "lift", y: -1, a: 1.5, o: [12, 9] }, "cut"],
    ["path", { d: "M6 10.6v5.4c0 1.657 2.686 3 6 3c2.334 0 4.357 -.666 5.35 -1.64m.65 -3.36v-3.4", fill: "none" }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});
