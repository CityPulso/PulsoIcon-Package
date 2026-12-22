import { icon } from "../icon.js";

// Drawn after Simple Icons "corsair" (CC0-1.0). Corsair is a trademark of its owner.
export const BrandCorsair = icon("BrandCorsair", "brand-corsair", {
  nodes: [
    ["path", { d: "M3 20c6 0 13-1 18-4" }],
    ["path", { d: "M5 19c.5-3 1.5-5 3-7 .5 2.5.5 4.5 0 7" }, { r: "sway", a: 5, o: [6, 19] }],
    ["path", { d: "M10 18.5c.3-3.5 1.5-6.5 3.5-9 .7 3 .7 6-.3 8.5" }, { r: "sway", a: 5, d: 0.08, o: [11, 18.5] }],
    ["path", { d: "M15 17.5c.3-4.5 2-9 5-12.5.8 4 .5 8.5-1 11.5" }, { r: "sway", a: 5, d: 0.16, o: [16, 17.5] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M3 20c6 0 13-1 18-4", fill: "none" }],
    ["path", { d: "M5 19c.5-3 1.5-5 3-7 .5 2.5.5 4.5 0 7", fill: "none" }, { r: "sway", a: 5, o: [6, 19] }],
    ["path", { d: "M10 18.5c.3-3.5 1.5-6.5 3.5-9 .7 3 .7 6-.3 8.5", fill: "none" }, { r: "sway", a: 5, d: 0.08, o: [11, 18.5] }],
    ["path", { d: "M15 17.5c.3-4.5 2-9 5-12.5.8 4 .5 8.5-1 11.5", fill: "none" }, { r: "sway", a: 5, d: 0.16, o: [16, 17.5] }],
  ],
});
