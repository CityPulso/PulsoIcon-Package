import { icon } from "../icon.js";

// Drawn after Simple Icons "addydotio" (CC0-1.0). addy.io is a trademark of its owner.
export const BrandAddyIo = icon("BrandAddyIo", "brand-addy-io", {
  nodes: [
    ["path", { d: "M8 9V7a4 4 0 0 1 8 0v2" }, { r: "lift", y: -1, a: 1.5 }],
    ["path", { d: "M18.5 15.5v2a3.5 3.5 0 0 1-3.5 3.5H9a3.5 3.5 0 0 1-3.5-3.5v-4A3.5 3.5 0 0 1 9 10h6a3.5 3.5 0 0 1 3.5 3.5v2h-6.5v-2.5h3" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M12 4L12.13 4.13L13.13 4.25L14.13 4.88L14.38 5.25L14.75 5.88L14.88 6.88L15 7L15 9L9 9L9 7L9.13 6.88L9.25 5.88L9.88 4.88L10.88 4.25L11.88 4.13Z" },
      { r: "lift", y: -1, a: 1.5 },
    ],
    [
      "path",
      {
        d: "M8.75 11L15.25 11L16.38 11.38L17.13 12.13L17.5 13.25L17.5 14.5L13 14.5L13 14L15.25 14L15.88 13.5L16 12.75L15.25 12L11.75 12L11 12.75L11 15.75L11.5 16.38L11.75 16.5L17.5 16.5L17.5 17.75L17.25 18.63L16.38 19.63L15.25 20L8.75 20L7.63 19.63L6.88 18.88L6.5 17.75L6.5 13.25L6.88 12.13L7.63 11.38Z",
      },
      { r: "draw", d: 0.1 },
    ],
    ["path", { d: "M8 9V7a4 4 0 0 1 8 0v2", fill: "none" }, { r: "lift", y: -1, a: 1.5 }],
    ["path", { d: "M18.5 15.5v2a3.5 3.5 0 0 1-3.5 3.5H9a3.5 3.5 0 0 1-3.5-3.5v-4A3.5 3.5 0 0 1 9 10h6a3.5 3.5 0 0 1 3.5 3.5v2h-6.5v-2.5h3", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M8.54 10.04L15.46 10.04" }, { r: "draw", d: 0.1 }, "cut"],
    ["path", { d: "M18 15.5L12 15.5L12 13L15 13" }, { r: "draw", d: 0.1 }, "cut"],
  ],
});
