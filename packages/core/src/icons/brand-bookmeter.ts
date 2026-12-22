import { icon } from "../icon.js";

// Drawn after Simple Icons "bookmeter" (CC0-1.0). Bookmeter is a trademark of its owner.
export const BrandBookmeter = icon("BrandBookmeter", "brand-bookmeter", {
  nodes: [
    ["rect", { x: "3", y: "14", width: "4", height: "7", rx: "0.5" }, { r: "grow", o: [5, 21] }],
    ["rect", { x: "10", y: "9", width: "4", height: "12", rx: "0.5" }, { r: "grow", d: 0.08, o: [12, 21] }],
    ["rect", { x: "17", y: "3", width: "4", height: "18", rx: "0.5" }, { r: "grow", d: 0.16, o: [19, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18 4L20 4L20 20L18 20Z" }, { r: "grow", d: 0.16, o: [19, 21] }],
    ["path", { d: "M11 10L13 10L13 20L11 20Z" }, { r: "grow", d: 0.08, o: [12, 21] }],
    ["path", { d: "M4 15L6 15L6 20L4 20Z" }, { r: "grow", o: [5, 21] }],
    ["rect", { x: "3", y: "14", width: "4", height: "7", rx: "0.5", fill: "none" }, { r: "grow", o: [5, 21] }],
    ["rect", { x: "10", y: "9", width: "4", height: "12", rx: "0.5", fill: "none" }, { r: "grow", d: 0.08, o: [12, 21] }],
    ["rect", { x: "17", y: "3", width: "4", height: "18", rx: "0.5", fill: "none" }, { r: "grow", d: 0.16, o: [19, 21] }],
  ],
});
