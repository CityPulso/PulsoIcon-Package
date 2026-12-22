import { icon } from "../icon.js";

// Drawn after Simple Icons "pm2" (CC0-1.0). PM2 is a trademark of its owner.

export const BrandPm2 = icon("BrandPm2", "brand-pm2", {
  nodes: [
    ["path", { d: "M3 4h13l5 8-5 8H3" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M3 8h10.5l2.5 4-2.5 4H3" }, { r: "slide", d: 0.06, x: 1, a: 1.5 }],
    ["path", { d: "M3 12h8" }, { r: "slide", d: 0.12, x: 1, a: 1.5 }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M3 4h13l5 8-5 8H3", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M3 8h10.5l2.5 4-2.5 4H3", fill: "none" }, { r: "slide", d: 0.06, x: 1, a: 1.5 }],
    ["path", { d: "M3 12h8", fill: "none" }, { r: "slide", d: 0.12, x: 1, a: 1.5 }],
  ],
});
