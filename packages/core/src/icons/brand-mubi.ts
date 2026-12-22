import { icon } from "../icon.js";

// Drawn after Simple Icons "mubi" (CC0-1.0). MUBI is a trademark of its owner.
export const BrandMubi = icon("BrandMubi", "brand-mubi", {
  nodes: [
    ["circle", { cx: "5", cy: "5", r: "1.75" }, { r: "pop", d: 0.0, o: [5, 5] }],
    ["circle", { cx: "5", cy: "12", r: "1.75" }, { r: "pop", d: 0.04, o: [5, 12] }],
    ["circle", { cx: "5", cy: "19", r: "1.75" }, { r: "pop", d: 0.08, o: [5, 19] }],
    ["circle", { cx: "12", cy: "5", r: "1.75" }, { r: "pop", d: 0.12, o: [12, 5] }],
    ["circle", { cx: "12", cy: "12", r: "1.75" }, { r: "pop", d: 0.16, o: [12, 12] }],
    ["circle", { cx: "12", cy: "19", r: "1.75" }, { r: "pop", d: 0.2, o: [12, 19] }],
    ["circle", { cx: "19", cy: "12", r: "1.75" }, { r: "pop", d: 0.24, o: [19, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 4.25L5.38 4.38L5.75 5L5.63 5.38L5 5.75L4.63 5.63L4.25 5L4.38 4.63Z" }, { r: "pop", d: 0, o: [5, 5] }],
    ["path", { d: "M12 4.25L12.38 4.38L12.75 5L12.63 5.38L12 5.75L11.63 5.63L11.25 5L11.38 4.63Z" }, { r: "pop", d: 0.12, o: [12, 5] }],
    ["path", { d: "M5 11.25L5.38 11.38L5.75 12L5.63 12.38L5 12.75L4.63 12.63L4.25 12L4.38 11.63Z" }, { r: "pop", d: 0.04, o: [5, 12] }],
    ["path", { d: "M12 11.25L12.38 11.38L12.75 12L12.63 12.38L12 12.75L11.63 12.63L11.25 12L11.38 11.63Z" }, { r: "pop", d: 0.16, o: [12, 12] }],
    ["path", { d: "M19 11.25L19.38 11.38L19.75 12L19.63 12.38L19 12.75L18.63 12.63L18.25 12L18.38 11.63Z" }, { r: "pop", d: 0.24, o: [19, 12] }],
    ["path", { d: "M5 18.25L5.38 18.38L5.75 19L5.63 19.38L5 19.75L4.63 19.63L4.25 19L4.38 18.63Z" }, { r: "pop", d: 0.08, o: [5, 19] }],
    ["path", { d: "M12 18.25L12.38 18.38L12.75 19L12.63 19.38L12 19.75L11.63 19.63L11.25 19L11.38 18.63Z" }, { r: "pop", d: 0.2, o: [12, 19] }],
    ["circle", { cx: "5", cy: "5", r: "1.75", fill: "none" }, { r: "pop", d: 0, o: [5, 5] }],
    ["circle", { cx: "5", cy: "12", r: "1.75", fill: "none" }, { r: "pop", d: 0.04, o: [5, 12] }],
    ["circle", { cx: "5", cy: "19", r: "1.75", fill: "none" }, { r: "pop", d: 0.08, o: [5, 19] }],
    ["circle", { cx: "12", cy: "5", r: "1.75", fill: "none" }, { r: "pop", d: 0.12, o: [12, 5] }],
    ["circle", { cx: "12", cy: "12", r: "1.75", fill: "none" }, { r: "pop", d: 0.16, o: [12, 12] }],
    ["circle", { cx: "12", cy: "19", r: "1.75", fill: "none" }, { r: "pop", d: 0.2, o: [12, 19] }],
    ["circle", { cx: "19", cy: "12", r: "1.75", fill: "none" }, { r: "pop", d: 0.24, o: [19, 12] }],
  ],
});
