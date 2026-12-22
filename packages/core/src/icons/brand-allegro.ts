import { icon } from "../icon.js";

// Drawn after Simple Icons "allegro" (CC0-1.0). Allegro is a trademark of its owner.
export const BrandAllegro = icon("BrandAllegro", "brand-allegro", {
  nodes: [
    ["circle", { cx: "6.5", cy: "14", r: "3.5" }, { r: "draw" }],
    ["path", { d: "M10 10.5v7" }, { r: "draw", d: 0.08 }],
    ["path", { d: "M14 5v12.5" }, { r: "draw", d: 0.16 }],
    ["path", { d: "M18.5 5v11a1.5 1.5 0 0 0 2.5 1.2" }, { r: "draw", d: 0.24 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["circle", { cx: "6.5", cy: "14", r: "3.5", fill: "none" }, { r: "draw" }],
    ["path", { d: "M10 10.5v7", fill: "none" }, { r: "draw", d: 0.08 }],
    ["path", { d: "M14 5v12.5", fill: "none" }, { r: "draw", d: 0.16 }],
    ["path", { d: "M18.5 5v11a1.5 1.5 0 0 0 2.5 1.2", fill: "none" }, { r: "draw", d: 0.24 }],
  ],
});
