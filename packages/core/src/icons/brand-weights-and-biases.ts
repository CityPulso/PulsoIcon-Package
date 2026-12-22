import { icon } from "../icon.js";

// Drawn after Simple Icons "weightsandbiases" (CC0-1.0). Weights & Biases is a trademark of its owner.
export const BrandWeightsAndBiases = icon("BrandWeightsAndBiases", "brand-weights-and-biases", {
  nodes: [
    ["path", { d: "M6 4h.01" }, { r: "pop", o: [6, 4] }],
    ["circle", { cx: "6", cy: "9", r: "1.5" }, { r: "pop", d: 0.05, o: [6, 9] }],
    ["path", { d: "M6 14h.01" }, { r: "pop", d: 0.1, o: [6, 14] }],
    ["circle", { cx: "6", cy: "19", r: "1.5" }, { r: "pop", d: 0.15, o: [6, 19] }],
    ["path", { d: "M12 4h.01M12 9h.01M12 19.5h.01" }, { r: "pop", d: 0.1, o: [12, 12] }],
    ["circle", { cx: "12", cy: "14", r: "1.5" }, { r: "pop", d: 0.2, o: [12, 14] }],
    ["circle", { cx: "18", cy: "4.5", r: "1.5" }, { r: "pop", d: 0.2, o: [18, 4.5] }],
    ["path", { d: "M18 9.5h.01M18 19h.01" }, { r: "pop", d: 0.25, o: [18, 14] }],
    ["circle", { cx: "18", cy: "14", r: "1.5" }, { r: "pop", d: 0.3, o: [18, 14] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18 4L18.5 4.5L18 5L17.5 4.5Z" }, { r: "pop", d: 0.2, o: [18, 4.5] }],
    ["path", { d: "M6 8.5L6.5 9L6 9.5L5.5 9Z" }, { r: "pop", d: 0.05, o: [6, 9] }],
    ["path", { d: "M12 13.5L12.5 14L12 14.5L11.5 14Z" }, { r: "pop", d: 0.2, o: [12, 14] }],
    ["path", { d: "M18 13.5L18.5 14L18 14.5L17.5 14Z" }, { r: "pop", d: 0.3, o: [18, 14] }],
    ["path", { d: "M6 18.5L6.5 19L6 19.5L5.5 19Z" }, { r: "pop", d: 0.15, o: [6, 19] }],
    ["path", { d: "M6 4h.01", fill: "none" }, { r: "pop", o: [6, 4] }],
    ["circle", { cx: "6", cy: "9", r: "1.5", fill: "none" }, { r: "pop", d: 0.05, o: [6, 9] }],
    ["path", { d: "M6 14h.01", fill: "none" }, { r: "pop", d: 0.1, o: [6, 14] }],
    ["circle", { cx: "6", cy: "19", r: "1.5", fill: "none" }, { r: "pop", d: 0.15, o: [6, 19] }],
    ["path", { d: "M12 4h.01M12 9h.01M12 19.5h.01", fill: "none" }, { r: "pop", d: 0.1, o: [12, 12] }],
    ["circle", { cx: "12", cy: "14", r: "1.5", fill: "none" }, { r: "pop", d: 0.2, o: [12, 14] }],
    ["circle", { cx: "18", cy: "4.5", r: "1.5", fill: "none" }, { r: "pop", d: 0.2, o: [18, 4.5] }],
    ["path", { d: "M18 9.5h.01M18 19h.01", fill: "none" }, { r: "pop", d: 0.25, o: [18, 14] }],
    ["circle", { cx: "18", cy: "14", r: "1.5", fill: "none" }, { r: "pop", d: 0.3, o: [18, 14] }],
  ],
});
