import { icon } from "../icon.js";

// Drawn after Simple Icons "blazor" (CC0-1.0). Blazor is a trademark of its owner.
export const BrandBlazor = icon("BrandBlazor", "brand-blazor", {
  nodes: [
    ["circle", { cx: "11", cy: "13", r: "3" }],
    ["path", { d: "M14 10v4a2 2 0 0 0 4 0v-1a7 7 0 1 0-2.8 5.6" }],
    ["path", { d: "M13 6.2c3-.2 5.5-1.7 7-4.2.6 3-.5 5.8-2.2 7.4" }, { r: "flicker", o: [17, 6] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["circle", { cx: "11", cy: "13", r: "3", fill: "none" }],
    ["path", { d: "M14 10v4a2 2 0 0 0 4 0v-1a7 7 0 1 0-2.8 5.6", fill: "none" }],
    ["path", { d: "M13 6.2c3-.2 5.5-1.7 7-4.2.6 3-.5 5.8-2.2 7.4", fill: "none" }, { r: "flicker", o: [17, 6] }],
  ],
});
