import { icon } from "../icon.js";

// Drawn after Simple Icons "hey" (CC0-1.0). HEY is a trademark of its owner.

export const BrandHey = icon("BrandHey", "brand-hey", {
  svg: { r: "swing", a: 14, o: [12, 21] },
  nodes: [
    ["path", { d: "M3 11.5c1.5 0 2.5 1 3.5 3" }],
    ["path", { d: "M7 15L6 6.5a1.5 1.5 0 0 1 3-.3l1 6" }],
    ["path", { d: "M10 12V4.5a1.5 1.5 0 0 1 3 0V12" }],
    ["path", { d: "M13 12l1-6a1.5 1.5 0 0 1 3 .5l-1 6.5" }],
    ["path", { d: "M16 13c1.5-1.8 3.8-1.5 3.6.3-.2 1-1.2 2.4-2.6 4.2-2.4 3.2-7.6 3.6-10.5-1" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.5 4L12 4.5L12 12.25L12.13 12.5L12.75 13L13.25 13L13.88 12.5L14.13 11.75L14.13 11.13L14.25 11L14.38 9.63L14.63 8.88L15 6.13L15.13 5.88L15.63 5.75L16 6.13L16 6.63L15.75 7.5L15.63 9.13L15.38 9.88L15.25 11.5L15 12.38L15 13.25L15.5 13.88L16.25 14L17.75 12.88L18.5 12.88L18.63 13L18.5 13.5L17.75 14.88L17.25 15.38L17.13 15.75L16.38 16.75L14.88 18.13L13 18.88L10.88 18.75L9.88 18.25L9.63 18.25L8.5 17.38L7.38 16L8 15.25L8 14.25L7.88 14.13L7.88 13.25L7.75 13.13L7.75 12.13L7.63 12L7.63 11L7.5 10.88L7.5 10.13L7.38 10L7.38 9L7.25 8.88L7.25 7.88L7.13 7.75L7 6.25L7.13 6L7.63 5.88L8 6.38L9 12.5L9.5 13.13L10.25 13.25L11 12.5L11 4.5Z",
      },
    ],
    ["path", { d: "M3 11.5c1.5 0 2.5 1 3.5 3", fill: "none" }],
    ["path", { d: "M7 15L6 6.5a1.5 1.5 0 0 1 3-.3l1 6", fill: "none" }],
    ["path", { d: "M6.91 14.27L6.69 12.33" }, undefined, "cut"],
    ["path", { d: "M8.89 5.82L10 12.2" }, undefined, "cut"],
    ["path", { d: "M10 12V4.5a1.5 1.5 0 0 1 3 0V12", fill: "none" }],
    ["path", { d: "M10 12L10 5" }, undefined, "cut"],
    ["path", { d: "M13 5L13 12" }, undefined, "cut"],
    ["path", { d: "M13 12l1-6a1.5 1.5 0 0 1 3 .5l-1 6.5", fill: "none" }],
    ["path", { d: "M13 12L14 6L14.14 5.63" }, undefined, "cut"],
    ["path", { d: "M16.19 11.8L16 13" }, undefined, "cut"],
    ["path", { d: "M16 13c1.5-1.8 3.8-1.5 3.6.3-.2 1-1.2 2.4-2.6 4.2-2.4 3.2-7.6 3.6-10.5-1", fill: "none" }],
    ["path", { d: "M16 13L16.59 12.42L17.01 12.16" }, undefined, "cut"],
  ],
});
