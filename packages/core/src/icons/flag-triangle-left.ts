import { icon } from "../icon.js";

export const FlagTriangleLeft = icon("FlagTriangleLeft", "flag-triangle-left", {
  nodes: [["path", { d: "M18 22V2.8a.8.8 0 0 0-1.17-.71L5.45 7.78a.8.8 0 0 0 0 1.44L18 15.5" }, { r: "swing", a: -10, o: [18, 22] }]],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M17 3.13L17 13.88L15.38 13L15.13 13L14.38 12.5L14.13 12.5L13.38 12L13.13 12L12.38 11.5L12.13 11.5L11.38 11L11.13 11L10.38 10.5L10.13 10.5L9.38 10L9.13 10L8.38 9.5L8.13 9.5L7.38 9L7.13 9L6.38 8.5L6.13 8.5L6.38 8.5L10.13 6.63L10.38 6.38L10.63 6.38L11.38 5.88L11.63 5.88L12.38 5.38L12.63 5.38Z",
      },
      { r: "swing", a: -10, o: [18, 22] },
    ],
    ["path", { d: "M18 22V2.8a.8.8 0 0 0-1.17-.71L5.45 7.78a.8.8 0 0 0 0 1.44L18 15.5", fill: "none" }, { r: "swing", a: -10, o: [18, 22] }],
  ],
});
