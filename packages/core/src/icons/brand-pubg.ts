import { icon } from "../icon.js";

// Drawn after Simple Icons "pubg" (CC0-1.0). PUBG is a trademark of its owner.
export const BrandPubg = icon("BrandPubg", "brand-pubg", {
  nodes: [
    ["path", { d: "M4 11.5a8.5 7.5 0 0 1 17 1V16a2 2 0 0 1-2 2h-4.5" }, { r: "press", a: 0.05, o: [12, 18] }],
    ["rect", { x: "2.5", y: "11.5", width: "11", height: "4.5", rx: "1.5" }, { r: "lift", d: 0.1, y: -1, a: -8, o: [13.5, 11.5] }],
    ["path", { d: "M6 16c0 2.5 2 4 5 4" }, { r: "swing", d: 0.15, a: 10, o: [6, 16] }],
    ["path", { d: "M17 14h.01" }, { r: "pop", d: 0.25, o: [17, 14] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3.5 12.5L12.5 12.5L12.5 15L3.5 15Z" }, { r: "lift", d: 0.1, y: -1, a: -8, o: [13.5, 11.5] }],
    ["path", { d: "M4 11.5a8.5 7.5 0 0 1 17 1V16a2 2 0 0 1-2 2h-4.5", fill: "none" }, { r: "press", a: 0.05, o: [12, 18] }],
    ["rect", { x: "2.5", y: "11.5", width: "11", height: "4.5", rx: "1.5", fill: "none" }, { r: "lift", d: 0.1, y: -1, a: -8, o: [13.5, 11.5] }],
    ["path", { d: "M6 16c0 2.5 2 4 5 4" }, { r: "swing", d: 0.15, a: 10, o: [6, 16] }, "line"],
    ["path", { d: "M17 14h.01", fill: "none" }, { r: "pop", d: 0.25, o: [17, 14] }],
  ],
});
