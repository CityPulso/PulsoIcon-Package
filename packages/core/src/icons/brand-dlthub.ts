import { icon } from "../icon.js";

// Drawn after Simple Icons "dlthub" (CC0-1.0). dlthub is a trademark of its owner.
export const BrandDlthub = icon("BrandDlthub", "brand-dlthub", {
  nodes: [
    ["path", { d: "M9.5 5v12.5" }, { r: "draw" }],
    ["circle", { cx: "6.5", cy: "14.5", r: "3" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M13 5v12.5" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M17 6v9.5a2 2 0 0 0 2 2h1M15 9.5h5" }, { r: "draw", d: 0.2 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M9.5 5v12.5", fill: "none" }, { r: "draw" }],
    ["circle", { cx: "6.5", cy: "14.5", r: "3", fill: "none" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M13 5v12.5", fill: "none" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M17 6v9.5a2 2 0 0 0 2 2h1M15 9.5h5", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
