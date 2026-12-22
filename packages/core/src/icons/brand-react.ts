import { icon } from "../icon.js";

export const BrandReact = icon("BrandReact", "brand-react", {
  svg: { r: "spin", a: 180 },
  nodes: [
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "4" }],
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "4", transform: "rotate(60 12 12)" }],
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "4", transform: "rotate(120 12 12)" }],
    ["circle", { cx: "12", cy: "12", r: "1" }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "4", fill: "none" }],
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "4", transform: "rotate(60 12 12)", fill: "none" }],
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "4", transform: "rotate(120 12 12)", fill: "none" }],
    ["circle", { cx: "12", cy: "12", r: "1", fill: "none" }],
  ],
});
