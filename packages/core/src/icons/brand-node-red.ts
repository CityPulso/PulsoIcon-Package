import { icon } from "../icon.js";

// Drawn after Simple Icons "nodered" (CC0-1.0). Node-RED is a trademark of its owner.
export const BrandNodeRed = icon("BrandNodeRed", "brand-node-red", {
  nodes: [
    ["rect", { x: "2", y: "10.5", width: "4", height: "3", rx: "1" }],
    ["rect", { x: "11", y: "4.5", width: "8", height: "4", rx: "1.5" }],
    ["rect", { x: "16", y: "15.5", width: "5", height: "4", rx: "1.5" }],
    ["path", { d: "M6 12c3 0 2-5.5 5-5.5" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M6 12c4 0 5 5.5 10 5.5" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 5.5L18 5.5L18 7.5L12 7.5Z" }],
    ["path", { d: "M3 11.5L5 11.5L5 12.5L3 12.5Z" }],
    ["path", { d: "M17 16.5L20 16.5L20 18.5L17 18.5Z" }],
    ["rect", { x: "2", y: "10.5", width: "4", height: "3", rx: "1", fill: "none" }],
    ["path", { d: "M6 11.25L6 12.5" }, undefined, "cut"],
    ["rect", { x: "11", y: "4.5", width: "8", height: "4", rx: "1.5", fill: "none" }],
    ["path", { d: "M11 7.75L11 6.75" }, undefined, "cut"],
    ["rect", { x: "16", y: "15.5", width: "5", height: "4", rx: "1.5", fill: "none" }],
    ["path", { d: "M6 12c3 0 2-5.5 5-5.5" }, { r: "draw", d: 0.05 }, "line"],
    ["path", { d: "M6 12c4 0 5 5.5 10 5.5" }, { r: "draw", d: 0.15 }, "line"],
  ],
});
