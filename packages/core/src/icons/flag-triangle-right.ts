import { icon } from "../icon.js";

export const FlagTriangleRight = icon("FlagTriangleRight", "flag-triangle-right", {
  nodes: [["path", { d: "M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5" }, { r: "swing", a: 10, o: [6, 22] }]],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7 3.13L11.38 5.38L11.63 5.38L12.38 5.88L12.63 5.88L13.38 6.38L13.63 6.38L13.88 6.63L17.63 8.5L17.88 8.5L17.63 8.5L16.88 9L16.63 9L15.88 9.5L15.63 9.5L14.88 10L14.63 10L13.88 10.5L13.63 10.5L12.88 11L12.63 11L11.88 11.5L11.63 11.5L10.88 12L10.63 12L9.88 12.5L9.63 12.5L8.88 13L8.63 13L7 13.88Z",
      },
      { r: "swing", a: 10, o: [6, 22] },
    ],
    ["path", { d: "M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5", fill: "none" }, { r: "swing", a: 10, o: [6, 22] }],
  ],
});
