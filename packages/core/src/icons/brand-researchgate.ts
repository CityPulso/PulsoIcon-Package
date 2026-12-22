import { icon } from "../icon.js";

// Drawn after Simple Icons "researchgate" (CC0-1.0). ResearchGate is a trademark of its owner.
export const BrandResearchgate = icon("BrandResearchgate", "brand-researchgate", {
  nodes: [
    ["path", { d: "M4 6v14M2 20h4M2 6h6a3.5 3.5 0 0 1 0 7H4M7.5 13l3.5 7" }, { r: "draw" }],
    ["path", { d: "M20.5 4.25A2.5 2.5 0 1 0 21 6h-2" }, { r: "draw", d: 0.3 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M4 6v14M2 20h4M2 6h6a3.5 3.5 0 0 1 0 7H4M7.5 13l3.5 7", fill: "none" }, { r: "draw" }],
    ["path", { d: "M20.5 4.25A2.5 2.5 0 1 0 21 6h-2", fill: "none" }, { r: "draw", d: 0.3 }],
  ],
});
