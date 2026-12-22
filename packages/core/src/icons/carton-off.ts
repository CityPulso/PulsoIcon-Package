import { icon } from "../icon.js";

export const CartonOff = icon("CartonOff", "carton-off", {
  nodes: [
    ["path", { d: "M10 10H5v10a2 2 0 002 2h10a2 2 0 002-2v-1" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M13 22v-9" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M13.902 8.245 16 6h-4.343" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M19 13.343V10a2 2 0 00-.539-1.367L16 6V3a1 1 0 00-1-1H9a1 1 0 00-.857.486" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "m2 2 20 20" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M7.034 7.034 5.539 8.633A2 2 0 005 10" }, { r: "press", a: 0.05, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 11L9.63 11L12 13.38L12 21L6.88 21L6.5 20.88L6.13 20.5L6 20.13Z" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M14 15.38L18 19.38L18 20.13L17.88 20.5L17.5 20.88L17.13 21L14 21Z" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M10 10H5v10a2 2 0 002 2h10a2 2 0 002-2v-1", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M9.25 10L8.25 10" }, { r: "press", a: 0.05, o: [12, 12] }, "cut"],
    ["path", { d: "M6 10L5.5 10" }, { r: "press", a: 0.05, o: [12, 12] }, "cut"],
    ["path", { d: "M13 22v-9", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M13 21.5L13 13.75" }, { r: "press", a: 0.05, o: [12, 12] }, "cut"],
    ["path", { d: "M13.902 8.245 16 6h-4.343", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "M19 13.343V10a2 2 0 00-.539-1.367L16 6V3a1 1 0 00-1-1H9a1 1 0 00-.857.486", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["path", { d: "m2 2 20 20", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M7.034 7.034 5.539 8.633A2 2 0 005 10", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
  ],
});
