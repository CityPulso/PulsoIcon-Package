import { icon } from "../icon.js";

export const Tent = icon("Tent", "tent", {
  nodes: [
    ["path", { d: "M3.5 21 14 3" }, { r: "jelly", a: 0.06, o: [12, 21] }],
    ["path", { d: "M20.5 21 10 3" }, { r: "jelly", a: 0.06, o: [12, 21] }],
    ["path", { d: "M15.5 21 12 15l-3.5 6" }, { r: "jelly", a: 0.06, o: [12, 21] }],
    ["path", { d: "M2 21h20" }, { r: "growX", o: [12, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 8.38L18.75 20L16.13 20L13.25 15L12.25 14L11.75 14L11.13 14.5L8.88 18.5L8.25 19.38L8 20L5.25 20Z" }, { r: "jelly", a: 0.06, o: [12, 21] }],
    ["path", { d: "M3.5 21 14 3", fill: "none" }, { r: "jelly", a: 0.06, o: [12, 21] }],
    ["path", { d: "M20.5 21 10 3", fill: "none" }, { r: "jelly", a: 0.06, o: [12, 21] }],
    ["path", { d: "M15.5 21 12 15l-3.5 6", fill: "none" }, { r: "jelly", a: 0.06, o: [12, 21] }],
    ["path", { d: "M12.5 15.86L12 15L11.5 15.86" }, { r: "jelly", a: 0.06, o: [12, 21] }, "cut"],
    ["path", { d: "M2 21h20", fill: "none" }, { r: "growX", o: [12, 21] }],
  ],
});
