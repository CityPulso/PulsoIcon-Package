import { icon } from "../icon.js";

export const BrandSignalMessenger = icon("BrandSignalMessenger", "brand-signal-messenger", {
  nodes: [
    ["circle", { cx: "12", cy: "12", r: "10", strokeDasharray: "3.5 2.25" }, { r: "spin", a: 60, o: [12, 12] }],
    ["path", { d: "M6.4 14.1A6 6 0 1 1 9.9 17.6L6.5 18z" }, { r: "pop", d: 0.1, a: 0.15, o: [12, 12] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["circle", { cx: "12", cy: "12", r: "10", strokeDasharray: "3.5 2.25", fill: "none" }, { r: "spin", a: 60, o: [12, 12] }],
    ["path", { d: "M6.4 14.1A6 6 0 1 1 9.9 17.6L6.5 18z", fill: "none" }, { r: "pop", d: 0.1, a: 0.15, o: [12, 12] }],
  ],
});
