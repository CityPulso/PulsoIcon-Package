import { icon } from "../icon.js";

// Drawn after Simple Icons "coderwall" (CC0-1.0). Coderwall is a trademark of its owner.
export const BrandCoderwall = icon("BrandCoderwall", "brand-coderwall", {
  nodes: [
    ["circle", { cx: "4.5", cy: "4.5", r: "1.75" }, { r: "pop", o: [4.5, 4.5] }],
    ["circle", { cx: "12", cy: "4.5", r: "1.75" }, { r: "pop", d: 0.06, o: [12, 4.5] }],
    ["circle", { cx: "19.5", cy: "4.5", r: "1.75" }, { r: "pop", d: 0.12, o: [19.5, 4.5] }],
    ["circle", { cx: "12", cy: "12", r: "1.75" }, { r: "pop", d: 0.18, o: [12, 12] }],
    ["circle", { cx: "19.5", cy: "12", r: "1.75" }, { r: "pop", d: 0.24, o: [19.5, 12] }],
    ["circle", { cx: "19.5", cy: "19.5", r: "1.75" }, { r: "pop", d: 0.3, o: [19.5, 19.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.5 3.75L4.88 3.88L5.25 4.5L5.13 4.88L4.5 5.25L4.13 5.13L3.75 4.5L3.88 4.13Z" }, { r: "pop", o: [4.5, 4.5] }],
    ["path", { d: "M12 3.75L12.38 3.88L12.75 4.5L12.63 4.88L12 5.25L11.63 5.13L11.25 4.5L11.38 4.13Z" }, { r: "pop", d: 0.06, o: [12, 4.5] }],
    ["path", { d: "M19.5 3.75L19.88 3.88L20.25 4.5L20.13 4.88L19.5 5.25L19.13 5.13L18.75 4.5L18.88 4.13Z" }, { r: "pop", d: 0.12, o: [19.5, 4.5] }],
    ["path", { d: "M12 11.25L12.38 11.38L12.75 12L12.63 12.38L12 12.75L11.63 12.63L11.25 12L11.38 11.63Z" }, { r: "pop", d: 0.18, o: [12, 12] }],
    ["path", { d: "M19.5 11.25L19.88 11.38L20.25 12L20.13 12.38L19.5 12.75L19.13 12.63L18.75 12L18.88 11.63Z" }, { r: "pop", d: 0.24, o: [19.5, 12] }],
    ["path", { d: "M19.5 18.75L19.88 18.88L20.25 19.5L20.13 19.88L19.5 20.25L19.13 20.13L18.75 19.5L18.88 19.13Z" }, { r: "pop", d: 0.3, o: [19.5, 19.5] }],
    ["circle", { cx: "4.5", cy: "4.5", r: "1.75", fill: "none" }, { r: "pop", o: [4.5, 4.5] }],
    ["circle", { cx: "12", cy: "4.5", r: "1.75", fill: "none" }, { r: "pop", d: 0.06, o: [12, 4.5] }],
    ["circle", { cx: "19.5", cy: "4.5", r: "1.75", fill: "none" }, { r: "pop", d: 0.12, o: [19.5, 4.5] }],
    ["circle", { cx: "12", cy: "12", r: "1.75", fill: "none" }, { r: "pop", d: 0.18, o: [12, 12] }],
    ["circle", { cx: "19.5", cy: "12", r: "1.75", fill: "none" }, { r: "pop", d: 0.24, o: [19.5, 12] }],
    ["circle", { cx: "19.5", cy: "19.5", r: "1.75", fill: "none" }, { r: "pop", d: 0.3, o: [19.5, 19.5] }],
  ],
});
