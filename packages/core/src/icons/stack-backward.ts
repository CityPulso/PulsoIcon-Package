import { icon } from "../icon.js";

// Adapted from Tabler Icons "stack-backward" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const StackBackward = icon("StackBackward", "stack-backward", {
  nodes: [
    ["path", { d: "M14 12l6 -3l-8 -4l-8 4l6 3" }],
    ["path", { d: "M10 12l-6 3l8 4l8 -4l-6 -3l-2 1l-2 -1", fill: "currentColor" }, { r: "slide", x: 0, y: -1, a: 2, o: [12, 15] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 6.13L13.63 7L13.88 7L14.63 7.5L14.88 7.5L15.63 8L15.88 8L16.63 8.5L16.88 8.5L17.63 9L17.88 9L17.63 9L16.88 9.5L16.63 9.5L15.88 10L15.63 10L14.88 10.5L14.63 10.5L13.88 11L13.63 11L12 11.88L11.38 11.5L11.13 11.5L10.88 11.25L10.13 11L9.88 10.75L9.13 10.5L8.88 10.25L8.13 10L7.88 9.75L7.13 9.5L6.38 9L6.13 9L6.38 9L7.13 8.5L7.38 8.5L8.13 8L8.38 8L9.13 7.5L9.38 7.5L10.13 7L10.38 7Z",
      },
    ],
    [
      "path",
      {
        d: "M10 13.13L11.63 14L12.38 14L14 13.13L15.63 14L15.88 14L16.63 14.5L16.88 14.5L17.63 15L17.88 15L17.63 15L16.88 15.5L16.63 15.5L15.88 16L15.63 16L14.88 16.5L14.63 16.5L13.88 17L13.63 17L12 17.88L10.38 17L10.13 17L9.38 16.5L9.13 16.5L8.38 16L8.13 16L7.38 15.5L7.13 15.5L6.38 15L6.13 15L6.38 15L7.13 14.5L7.38 14.5L8.13 14L8.38 14Z",
      },
      { r: "slide", x: 0, y: -1, a: 2, o: [12, 15] },
    ],
    ["path", { d: "M14 12l6 -3l-8 -4l-8 4l6 3", fill: "none" }],
    ["path", { d: "M14 12L15.11 11.44" }, undefined, "cut"],
    ["path", { d: "M8.89 11.44L10 12" }, undefined, "cut"],
    ["path", { d: "M10 12l-6 3l8 4l8 -4l-6 -3l-2 1l-2 -1", fill: "currentColor" }, { r: "slide", x: 0, y: -1, a: 2, o: [12, 15] }],
  ],
});
