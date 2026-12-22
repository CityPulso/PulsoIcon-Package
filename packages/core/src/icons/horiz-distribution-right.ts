import { icon } from "../icon.js";

// Adapted from Iconoir "horiz-distribution-right" (MIT, Copyright (c) 2021 Luca Burgio).
export const HorizDistributionRight = icon("HorizDistributionRight", "horiz-distribution-right", {
  nodes: [
    ["path", { d: "M5 17V7M5 17H10.4C10.7314 17 11 16.7314 11 16.4V7.6C11 7.26863 10.7314 7 10.4 7H5M5 17V20M5 7V4" }, { r: "slide", d: 0.1, x: 1, y: 0 }],
    ["path", { d: "M15 17V7M15 17H18.4C18.7314 17 19 16.7314 19 16.4V7.6C19 7.26863 18.7314 7 18.4 7H15M15 17V20M15 7V4" }, { r: "slide", x: 1, y: 0 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 8L10 8L10 16L6 16Z" }, { r: "slide", d: 0.1, x: 1, y: 0 }],
    ["path", { d: "M16 8L18 8L18 16L16 16Z" }, { r: "slide", x: 1, y: 0 }],
    ["path", { d: "M5 17V7M5 17H10.4C10.7314 17 11 16.7314 11 16.4V7.6C11 7.26863 10.7314 7 10.4 7H5M5 17V20M5 7V4", fill: "none" }, { r: "slide", d: 0.1, x: 1, y: 0 }],
    ["path", { d: "M15 17V7M15 17H18.4C18.7314 17 19 16.7314 19 16.4V7.6C19 7.26863 18.7314 7 18.4 7H15M15 17V20M15 7V4", fill: "none" }, { r: "slide", x: 1, y: 0 }],
  ],
});
