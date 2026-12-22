import { icon } from "../icon.js";

// Drawn after Simple Icons "robinhood" (CC0-1.0). Robinhood is a trademark of its owner.

export const BrandRobinhood = icon("BrandRobinhood", "brand-robinhood", {
  nodes: [
    ["path", { d: "M19.5 3C13 4 8.5 9 7.5 17" }, { r: "float", a: 1.5 }],
    ["path", { d: "M19.5 3c0 7-5 12.5-12 14" }, { r: "float", a: 1.5 }],
    ["path", { d: "M7.5 17 5 21" }, { r: "float", a: 1.5 }],
    ["path", { d: "M13 8.5 11 11" }, { r: "float", a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M18 4.38L18.38 4.38L18.38 4.75L18.25 4.88L18.25 5.5L17.75 7L17.75 7.38L16.75 9.5L15.5 11.25L13.75 13L12.5 13.75L11.75 14.38L11.5 14.38L9.88 15.25L8.88 15.5L9 14.38L10 11.5L10.13 11.38L10.75 12L11.5 11.88L12.75 10.5L14 8.75L13.88 8L13.25 7.5L12.75 7.5L13.63 6.63L14.88 5.88L15.25 5.5Z",
      },
      { r: "float", a: 1.5 },
    ],
    ["path", { d: "M19.5 3C13 4 8.5 9 7.5 17", fill: "none" }, { r: "float", a: 1.5 }],
    ["path", { d: "M19.5 3c0 7-5 12.5-12 14", fill: "none" }, { r: "float", a: 1.5 }],
    ["path", { d: "M7.5 17 5 21", fill: "none" }, { r: "float", a: 1.5 }],
    ["path", { d: "M13 8.5 11 11" }, { r: "float", a: 1.5 }, "cut"],
  ],
});
