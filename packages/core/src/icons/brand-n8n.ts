import { icon } from "../icon.js";

// Drawn after Simple Icons "n8n" (CC0-1.0). n8n is a trademark of its owner.
export const BrandN8n = icon("BrandN8n", "brand-n8n", {
  nodes: [
    ["circle", { cx: "4", cy: "12", r: "2" }, { r: "pop", o: [4, 12] }],
    ["path", { d: "M6 12h3" }],
    ["circle", { cx: "11", cy: "12", r: "2" }, { r: "pop", d: 0.12, o: [11, 12] }],
    ["path", { d: "M13 12h1c2 0 2-5 4-5" }],
    ["circle", { cx: "20", cy: "7", r: "2" }, { r: "pop", d: 0.24, o: [20, 7] }],
    ["path", { d: "M14 12c2 0 2 5 4 5" }],
    ["circle", { cx: "20", cy: "17", r: "2" }, { r: "pop", d: 0.3, o: [20, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M20 6L20.63 6.25L21 7L20.75 7.63L20 8L19.38 7.75L19 7L19.25 6.38Z" }, { r: "pop", d: 0.24, o: [20, 7] }],
    ["path", { d: "M4 11L4.63 11.25L5 12L4.75 12.63L4 13L3.38 12.75L3 12L3.25 11.38Z" }, { r: "pop", o: [4, 12] }],
    ["path", { d: "M11 11L11.63 11.25L12 12L11.75 12.63L11 13L10.38 12.75L10 12L10.25 11.38Z" }, { r: "pop", d: 0.12, o: [11, 12] }],
    ["path", { d: "M20 16L20.63 16.25L21 17L20.75 17.63L20 18L19.38 17.75L19 17L19.25 16.38Z" }, { r: "pop", d: 0.3, o: [20, 17] }],
    ["circle", { cx: "4", cy: "12", r: "2", fill: "none" }, { r: "pop", o: [4, 12] }],
    ["path", { d: "M6 12h3", fill: "none" }],
    ["circle", { cx: "11", cy: "12", r: "2", fill: "none" }, { r: "pop", d: 0.12, o: [11, 12] }],
    ["path", { d: "M13 12h1c2 0 2-5 4-5", fill: "none" }],
    ["circle", { cx: "20", cy: "7", r: "2", fill: "none" }, { r: "pop", d: 0.24, o: [20, 7] }],
    ["path", { d: "M14 12c2 0 2 5 4 5", fill: "none" }],
    ["circle", { cx: "20", cy: "17", r: "2", fill: "none" }, { r: "pop", d: 0.3, o: [20, 17] }],
  ],
});
