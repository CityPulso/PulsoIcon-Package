import { icon } from "../icon.js";

// Drawn after Simple Icons "dts" (CC0-1.0). DTS is a trademark of its owner.
export const BrandDts = icon("BrandDts", "brand-dts", {
  nodes: [
    ["path", { d: "M8 7v9M8 13.5a2.5 2.5 0 1 0-5 0a2.5 2.5 0 1 0 5 0" }, { r: "draw" }],
    ["path", { d: "M11 8v6a2 2 0 0 0 2 2M10 10.5h3" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M21 11h-4a1.25 1.25 0 0 0 0 2.5h2a1.25 1.25 0 0 1 0 2.5h-4" }, { r: "draw", d: 0.24 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M8 7v9M8 13.5a2.5 2.5 0 1 0-5 0a2.5 2.5 0 1 0 5 0", fill: "none" }, { r: "draw" }],
    ["path", { d: "M11 8v6a2 2 0 0 0 2 2M10 10.5h3", fill: "none" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M21 11h-4a1.25 1.25 0 0 0 0 2.5h2a1.25 1.25 0 0 1 0 2.5h-4", fill: "none" }, { r: "draw", d: 0.24 }],
  ],
});
