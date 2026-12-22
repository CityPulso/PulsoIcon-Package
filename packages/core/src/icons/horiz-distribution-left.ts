import { icon } from "../icon.js";

// Adapted from Iconoir "horiz-distribution-left" (MIT, Copyright (c) 2021 Luca Burgio).
export const HorizDistributionLeft = icon("HorizDistributionLeft", "horiz-distribution-left", {
  nodes: [
    ["path", { d: "M19 17V7M19 17H13.6C13.2686 17 13 16.7314 13 16.4V7.6C13 7.26863 13.2686 7 13.6 7H19M19 17V20M19 7V4" }, { r: "slide", x: -1, y: 0 }],
    ["path", { d: "M9 17V7M9 17H5.6C5.26863 17 5 16.7314 5 16.4V7.6C5 7.26863 5.26863 7 5.6 7H9M9 17V20M9 7V4" }, { r: "slide", d: 0.1, x: -1, y: 0 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 8L8 8L8 16L6 16Z" }, { r: "slide", d: 0.1, x: -1, y: 0 }],
    ["path", { d: "M14 8L18 8L18 16L14 16Z" }, { r: "slide", x: -1, y: 0 }],
    ["path", { d: "M19 17V7M19 17H13.6C13.2686 17 13 16.7314 13 16.4V7.6C13 7.26863 13.2686 7 13.6 7H19M19 17V20M19 7V4", fill: "none" }, { r: "slide", x: -1, y: 0 }],
    ["path", { d: "M9 17V7M9 17H5.6C5.26863 17 5 16.7314 5 16.4V7.6C5 7.26863 5.26863 7 5.6 7H9M9 17V20M9 7V4", fill: "none" }, { r: "slide", d: 0.1, x: -1, y: 0 }],
  ],
});
