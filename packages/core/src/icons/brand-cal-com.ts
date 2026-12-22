import { icon } from "../icon.js";

// Drawn after Simple Icons "caldotcom" (CC0-1.0). Cal.com is a trademark of its owner.
export const BrandCalCom = icon("BrandCalCom", "brand-cal-com", {
  nodes: [
    ["path", { d: "M8.83 8.67A4 4 0 1 0 8.83 14.33" }, { r: "draw" }],
    ["path", { d: "M15.5 11.5v4" }, { r: "draw", d: 0.12 }],
    ["circle", { cx: "13.5", cy: "13.5", r: "2" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M18.5 7.5v8" }, { r: "draw", d: 0.24 }],
    ["path", { d: "M21.5 15.5h.01" }, { r: "pop", d: 0.36, o: [21.5, 15.5] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M8.83 8.67A4 4 0 1 0 8.83 14.33", fill: "none" }, { r: "draw" }],
    ["path", { d: "M15.5 11.5v4", fill: "none" }, { r: "draw", d: 0.12 }],
    ["circle", { cx: "13.5", cy: "13.5", r: "2", fill: "none" }, { r: "draw", d: 0.12 }],
    ["path", { d: "M18.5 7.5v8", fill: "none" }, { r: "draw", d: 0.24 }],
    ["path", { d: "M21.5 15.5h.01", fill: "none" }, { r: "pop", d: 0.36, o: [21.5, 15.5] }],
  ],
});
