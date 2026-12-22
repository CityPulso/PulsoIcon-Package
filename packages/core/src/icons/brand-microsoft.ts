import { icon } from "../icon.js";

export const BrandMicrosoft = icon("BrandMicrosoft", "brand-microsoft", {
  nodes: [
    ["rect", { x: "3", y: "3", width: "7.5", height: "7.5" }, { r: "pop", o: [6.75, 6.75] }],
    ["rect", { x: "13.5", y: "3", width: "7.5", height: "7.5" }, { r: "pop", d: 0.06, o: [17.25, 6.75] }],
    ["rect", { x: "3", y: "13.5", width: "7.5", height: "7.5" }, { r: "pop", d: 0.06, o: [6.75, 17.25] }],
    ["rect", { x: "13.5", y: "13.5", width: "7.5", height: "7.5" }, { r: "pop", d: 0.12, o: [17.25, 17.25] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 4L9.5 4L9.5 9.5L4 9.5Z" }, { r: "pop", o: [6.75, 6.75] }],
    ["path", { d: "M14.5 4L20 4L20 9.5L14.5 9.5Z" }, { r: "pop", d: 0.06, o: [17.25, 6.75] }],
    ["path", { d: "M4 14.5L9.5 14.5L9.5 20L4 20Z" }, { r: "pop", d: 0.06, o: [6.75, 17.25] }],
    ["path", { d: "M14.5 14.5L20 14.5L20 20L14.5 20Z" }, { r: "pop", d: 0.12, o: [17.25, 17.25] }],
    ["rect", { x: "3", y: "3", width: "7.5", height: "7.5", fill: "none" }, { r: "pop", o: [6.75, 6.75] }],
    ["rect", { x: "13.5", y: "3", width: "7.5", height: "7.5", fill: "none" }, { r: "pop", d: 0.06, o: [17.25, 6.75] }],
    ["rect", { x: "3", y: "13.5", width: "7.5", height: "7.5", fill: "none" }, { r: "pop", d: 0.06, o: [6.75, 17.25] }],
    ["rect", { x: "13.5", y: "13.5", width: "7.5", height: "7.5", fill: "none" }, { r: "pop", d: 0.12, o: [17.25, 17.25] }],
  ],
});
