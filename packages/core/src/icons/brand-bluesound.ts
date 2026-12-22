import { icon } from "../icon.js";

// Drawn after Simple Icons "bluesound" (CC0-1.0). Bluesound is a trademark of its owner.
export const BrandBluesound = icon("BrandBluesound", "brand-bluesound", {
  nodes: [
    ["path", { d: "M4 3h10a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 1 0 9H4" }, { r: "draw" }],
    ["path", { d: "M4 3v3a6 6 0 0 0 6 6 6 6 0 0 0-6 6v3" }, { r: "draw", d: 0.15 }],
  ],
  // One filled shape: the outline's two strokes together close it.
  solid: [
    ["path", { d: "M4 3h10a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 1 0 9H4v-3a6 6 0 0 1 6-6 6 6 0 0 1-6-6z" }, { r: "draw" }],
    ["path", { d: "M4 3v3a6 6 0 0 0 6 6 6 6 0 0 0-6 6v3", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
