import { icon } from "../icon.js";

// Drawn after Simple Icons "nexon" (CC0-1.0). NEXON is a trademark of its owner.
export const BrandNexon = icon("BrandNexon", "brand-nexon", {
  nodes: [
    ["path", { d: "M4 15V3l9 7.5V15" }, { r: "fold", o: [4, 15] }],
    ["path", { d: "M4 15h12l4 5H4z" }, { r: "press", d: 0.05, a: 0.06, o: [12, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 5.13L12 11L12 14L5 14Z" }, { r: "fold", o: [4, 15] }],
    ["path", { d: "M5 16L15.5 16L17.88 19L5 19Z" }, { r: "press", d: 0.05, a: 0.06, o: [12, 20] }],
    ["path", { d: "M4 15V3l9 7.5V15", fill: "none" }, { r: "fold", o: [4, 15] }],
    ["path", { d: "M4 15h12l4 5H4z", fill: "none" }, { r: "press", d: 0.05, a: 0.06, o: [12, 20] }],
    ["path", { d: "M4.5 15L13 15" }, { r: "press", d: 0.05, a: 0.06, o: [12, 20] }, "cut"],
  ],
});
