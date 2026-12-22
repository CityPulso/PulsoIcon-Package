import { icon } from "../icon.js";

export const Curtain = icon("Curtain", "curtain", {
  nodes: [
    ["path", { d: "M2 3h20" }, { r: "growX", o: [12, 3] }],
    ["path", { d: "M4 3v18h2.5C7 15 10 10 10 3" }, { r: "slide", x: -1, a: 1.2, o: [7, 12] }],
    ["path", { d: "M20 3v18h-2.5C17 15 14 10 14 3" }, { r: "slide", x: 1, a: 1.2, o: [17, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5 4L9 4L8.88 4.13L8.88 5.63L8.75 5.75L8.75 6.5L8.63 6.63L8.38 8.63L8.25 8.75L7.75 11.13L7.5 11.63L7.5 12.13L6.88 13.88L6.63 15.25L6.13 16.75L6 17.88L5.75 18.5L5.63 20L5 20Z",
      },
      { r: "slide", x: -1, a: 1.2, o: [7, 12] },
    ],
    [
      "path",
      { d: "M15 4L19 4L19 20L18.38 20L18.25 18.5L18 17.88L17.88 16.75L15.63 8.63L15.38 6.63L15.25 6.5L15.25 5.75L15.13 5.63L15.13 4.13Z" },
      { r: "slide", x: 1, a: 1.2, o: [17, 12] },
    ],
    ["path", { d: "M2 3h20", fill: "none" }, { r: "growX", o: [12, 3] }],
    ["path", { d: "M4 3v18h2.5C7 15 10 10 10 3", fill: "none" }, { r: "slide", x: -1, a: 1.2, o: [7, 12] }],
    ["path", { d: "M20 3v18h-2.5C17 15 14 10 14 3", fill: "none" }, { r: "slide", x: 1, a: 1.2, o: [17, 12] }],
  ],
});
