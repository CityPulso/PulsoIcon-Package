import { icon } from "../icon.js";

// Drawn after Simple Icons "contabo" (CC0-1.0). Contabo is a trademark of its owner.
export const BrandContabo = icon("BrandContabo", "brand-contabo", {
  nodes: [
    ["path", { d: "M11 14.5a4 4 0 1 1-1.2-2.85L14.2 17.35A4 4 0 1 0 13 14.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M3.2 13A4 4 0 0 1 6 9.6a6 6 0 0 1 12 0 4 4 0 0 1 2.8 3.4" }, { r: "float", a: 1, o: [12, 9] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M11 14.5a4 4 0 1 1-1.2-2.85L14.2 17.35A4 4 0 1 0 13 14.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M3.2 13A4 4 0 0 1 6 9.6a6 6 0 0 1 12 0 4 4 0 0 1 2.8 3.4", fill: "none" }, { r: "float", a: 1, o: [12, 9] }],
  ],
});
