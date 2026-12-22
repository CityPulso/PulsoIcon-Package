import { icon } from "../icon.js";

// Drawn after Simple Icons "prefect" (CC0-1.0). Prefect is a trademark of its owner.

export const BrandPrefect = icon("BrandPrefect", "brand-prefect", {
  nodes: [
    ["path", { d: "M6 3h12v9H12" }, { r: "draw" }],
    ["path", { d: "M6 3v18l6-4.5V12" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M6 12h6" }, { r: "draw", d: 0.24 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 4L17 4L17 11L7 11Z" }, { r: "draw" }],
    ["path", { d: "M7 13L11 13L11 16L7 19Z" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M6 3h12v9H12", fill: "none" }, { r: "draw" }],
    ["path", { d: "M6 3v18l6-4.5V12", fill: "none" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M6 12h6" }, { r: "draw", d: 0.24 }, "cut"],
  ],
});
