import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-wikipedia" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandWikipedia = icon("BrandWikipedia", "brand-wikipedia", {
  nodes: [
    ["path", { d: "M3 4.984h2" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M8 4.984h2.5" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M14.5 4.984h2.5" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M22 4.984h-2" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M4 4.984l5.455 14.516l6.545 -14.516" }, { r: "draw" }],
    ["path", { d: "M9 4.984l6 14.516l6 -14.516" }, { r: "draw", d: 0.1 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M3 4.984h2", fill: "none" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M8 4.984h2.5", fill: "none" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M14.5 4.984h2.5", fill: "none" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M22 4.984h-2", fill: "none" }, { r: "draw", d: 0.25 }],
    ["path", { d: "M4 4.984l5.455 14.516l6.545 -14.516", fill: "none" }, { r: "draw" }],
    ["path", { d: "M9 4.984l6 14.516l6 -14.516", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
