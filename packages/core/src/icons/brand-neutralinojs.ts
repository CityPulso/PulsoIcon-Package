import { icon } from "../icon.js";

// Drawn after Simple Icons "neutralinojs" (CC0-1.0). Neutralinojs is a trademark of its owner.
export const BrandNeutralinojs = icon("BrandNeutralinojs", "brand-neutralinojs", {
  nodes: [
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "4", transform: "rotate(30 12 12)" }, { r: "spin", o: [12, 12] }],
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "4", transform: "rotate(-30 12 12)" }, { r: "spin", d: 0.1, o: [12, 12] }],
    ["path", { d: "M12 13.5l-1.5-1.5a1 1 0 0 1 1.5-1.3a1 1 0 0 1 1.5 1.3z" }, { r: "beat", o: [12, 12] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "4", transform: "rotate(30 12 12)", fill: "none" }, { r: "spin", o: [12, 12] }],
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "4", transform: "rotate(-30 12 12)", fill: "none" }, { r: "spin", d: 0.1, o: [12, 12] }],
    ["path", { d: "M12 13.5l-1.5-1.5a1 1 0 0 1 1.5-1.3a1 1 0 0 1 1.5 1.3z", fill: "none" }, { r: "beat", o: [12, 12] }],
  ],
});
