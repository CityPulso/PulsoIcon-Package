import { icon } from "../icon.js";

// Drawn after Simple Icons "zensical" (CC0-1.0). Zensical is a trademark of its owner.

export const BrandZensical = icon("BrandZensical", "brand-zensical", {
  nodes: [
    ["path", { d: "M9 21a9 9 0 0 1 3-18h4.5a4 4 0 0 1 0 8H14" }, { r: "draw", o: [12, 12] }],
    ["path", { d: "M15 3a9 9 0 0 1-3 18H7.5a4 4 0 0 1 0-8H10" }, { r: "draw", d: 0.12, o: [12, 12] }],
    ["path", { d: "M15 9.5 9 14.5" }, { r: "draw", d: 0.3, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10.25 4L14.88 4L18 5.25L19.38 6.63L19.5 7L19.38 7.13L19.25 8.13L18.63 9.13L17.63 9.75L15.88 10L16 9.75L15.88 9L15.25 8.5L14.75 8.5L14.25 8.75L10.5 12L7 12L6.88 12.13L5.75 12.25L4.5 13.13L4.13 13.25L3.75 13.63L3.13 14.75L3 14.75L2.63 13.88L2.5 10.63L3.75 7.5L5.88 5.38L8.63 4.13L10.13 4.13Z",
      },
      { r: "draw", o: [12, 12] },
    ],
    [
      "path",
      {
        d: "M20.88 9.25L21 9.25L21.38 10.13L21.5 13.38L20.25 16.5L18.13 18.63L15.38 19.88L13.88 19.88L13.75 20L9.13 20L6 18.75L4.63 17.38L4.5 17L4.63 16.88L4.75 15.88L5.38 14.88L6.38 14.25L8.13 14L8 14.25L8.13 15L8.75 15.5L9.25 15.5L9.75 15.25L13.5 12L17 12L17.13 11.88L18.25 11.75L19.5 10.88L19.88 10.75L20.25 10.38Z",
      },
      { r: "draw", d: 0.12, o: [12, 12] },
    ],
    ["path", { d: "M9 21a9 9 0 0 1 3-18h4.5a4 4 0 0 1 0 8H14", fill: "none" }, { r: "draw", o: [12, 12] }],
    ["path", { d: "M7.67 20.5L5.67 19.74L4.29 18.44" }, { r: "draw", o: [12, 12] }, "cut"],
    ["path", { d: "M20.46 6.78L20.5 7L20.2 8.53L19.33 9.83L18.03 10.7L16.5 11L14 11" }, { r: "draw", o: [12, 12] }, "cut"],
    ["path", { d: "M15 3a9 9 0 0 1-3 18H7.5a4 4 0 0 1 0-8H10", fill: "none" }, { r: "draw", d: 0.12, o: [12, 12] }],
    ["path", { d: "M16.33 3.5L18.33 4.26L19.71 5.56" }, { r: "draw", d: 0.12, o: [12, 12] }, "cut"],
    ["path", { d: "M3.54 17.22L3.5 17L3.8 15.47L4.67 14.17L5.97 13.3L7.5 13L10 13" }, { r: "draw", d: 0.12, o: [12, 12] }, "cut"],
    ["path", { d: "M15 9.5 9 14.5" }, { r: "draw", d: 0.3, o: [12, 12] }, "cut"],
  ],
});
