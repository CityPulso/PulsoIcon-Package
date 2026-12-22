import { icon } from "../icon.js";

// Drawn after Simple Icons "boosty" (CC0-1.0). Boosty is a trademark of its owner.
export const BrandBoosty = icon("BrandBoosty", "brand-boosty", {
  nodes: [
    ["path", { d: "M9 2L4.42 11.61A7 7 0 1 0 16.36 9.5" }],
    ["path", { d: "M12.5 7.5L9.5 13.5h4l-2.5 5" }, { r: "flicker" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9.63 3L15.5 8.88L15.38 9.88L16.88 13L16.75 14.75L16.63 14.88L16.63 16L15.5 17.5L15.38 17.88L14.75 18.63L12 19.88L9 19.63L7.5 18.5L7.13 18.38L6.38 17.75L5.13 15L5.38 11.88L7.5 7.63L7.5 7.38L7.88 6.88L7.88 6.63Z",
      },
    ],
    ["path", { d: "M9 2L4.42 11.61A7 7 0 1 0 16.36 9.5", fill: "none" }],
    ["path", { d: "M12.5 7.5L9.5 13.5h4l-2.5 5" }, { r: "flicker" }, "cut"],
  ],
});
