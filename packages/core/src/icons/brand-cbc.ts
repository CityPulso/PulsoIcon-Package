import { icon } from "../icon.js";

// Drawn after Simple Icons "cbc" (CC0-1.0). CBC is a trademark of its owner.
export const BrandCbc = icon("BrandCbc", "brand-cbc", {
  nodes: [
    ["circle", { cx: "12", cy: "12", r: "2.5" }, { r: "pop", o: [12, 12] }],
    ["path", { d: "M9 7.5a3 3 0 0 1 6 0z" }, { r: "pop", d: 0.1, o: [12, 7.5] }],
    ["path", { d: "M16.5 9a3 3 0 0 1 0 6z" }, { r: "pop", d: 0.15, o: [16.5, 12] }],
    ["path", { d: "M15 16.5a3 3 0 0 1-6 0z" }, { r: "pop", d: 0.2, o: [12, 16.5] }],
    ["path", { d: "M7.5 15a3 3 0 0 1 0-6z" }, { r: "pop", d: 0.25, o: [7.5, 12] }],
    ["path", { d: "M5.5 5.5h.01M18.5 5.5h.01M5.5 18.5h.01M18.5 18.5h.01" }, { r: "pop", d: 0.35, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 5.5L13.13 5.88L13.63 6.5L10.38 6.5L10.88 5.88Z" }, { r: "pop", d: 0.1, o: [12, 7.5] }],
    ["path", { d: "M6.38 10.38L6.5 10.38L6.5 13.63L5.88 13.13L5.5 12L5.88 10.88Z" }, { r: "pop", d: 0.25, o: [7.5, 12] }],
    ["path", { d: "M17.5 10.38L18.13 10.88L18.5 12L18.13 13.13L17.63 13.63L17.5 13.63Z" }, { r: "pop", d: 0.15, o: [16.5, 12] }],
    ["path", { d: "M12 10.5L13 10.88L13.5 12L13.13 13L12 13.5L11 13.13L10.5 12L10.88 11Z" }, { r: "pop", o: [12, 12] }],
    ["path", { d: "M10.38 17.5L13.63 17.5L13.63 17.63L13.13 18.13L12 18.5L10.88 18.13Z" }, { r: "pop", d: 0.2, o: [12, 16.5] }],
    ["circle", { cx: "12", cy: "12", r: "2.5", fill: "none" }, { r: "pop", o: [12, 12] }],
    ["path", { d: "M9 7.5a3 3 0 0 1 6 0z", fill: "none" }, { r: "pop", d: 0.1, o: [12, 7.5] }],
    ["path", { d: "M12.25 7.5L11.75 7.5" }, { r: "pop", d: 0.1, o: [12, 7.5] }, "cut"],
    ["path", { d: "M16.5 9a3 3 0 0 1 0 6z", fill: "none" }, { r: "pop", d: 0.15, o: [16.5, 12] }],
    ["path", { d: "M16.5 12.25L16.5 11.75" }, { r: "pop", d: 0.15, o: [16.5, 12] }, "cut"],
    ["path", { d: "M15 16.5a3 3 0 0 1-6 0z", fill: "none" }, { r: "pop", d: 0.2, o: [12, 16.5] }],
    ["path", { d: "M11.75 16.5L12.25 16.5" }, { r: "pop", d: 0.2, o: [12, 16.5] }, "cut"],
    ["path", { d: "M7.5 15a3 3 0 0 1 0-6z", fill: "none" }, { r: "pop", d: 0.25, o: [7.5, 12] }],
    ["path", { d: "M7.5 11.75L7.5 12.25" }, { r: "pop", d: 0.25, o: [7.5, 12] }, "cut"],
    ["path", { d: "M5.5 5.5h.01M18.5 5.5h.01M5.5 18.5h.01M18.5 18.5h.01", fill: "none" }, { r: "pop", d: 0.35, o: [12, 12] }],
  ],
});
