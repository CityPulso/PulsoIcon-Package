import { icon } from "../icon.js";

// Drawn after Simple Icons "quantconnect" (CC0-1.0). QuantConnect is a trademark of its owner.
export const BrandQuantconnect = icon("BrandQuantconnect", "brand-quantconnect", {
  nodes: [
    ["path", { d: "M12 2a10 10 0 1 1-10 10h4" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M18.5 12a6.5 6.5 0 1 1-6.5-6.5" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M15 12a3 3 0 1 1-3-3" }, { r: "spin", d: 0.1, o: [12, 12] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M12 2a10 10 0 1 1-10 10h4", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M18.5 12a6.5 6.5 0 1 1-6.5-6.5", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["path", { d: "M15 12a3 3 0 1 1-3-3", fill: "none" }, { r: "spin", d: 0.1, o: [12, 12] }],
  ],
});
