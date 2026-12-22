import { icon } from "../icon.js";

// Drawn after Simple Icons "soundcharts" (CC0-1.0). Soundcharts is a trademark of its owner.
export const BrandSoundcharts = icon("BrandSoundcharts", "brand-soundcharts", {
  nodes: [
    ["rect", { x: "3", y: "10", width: "4", height: "4" }, { r: "grow", d: 0, o: [5, 14] }],
    ["rect", { x: "10", y: "6.5", width: "4", height: "7.5" }, { r: "grow", d: 0.1, o: [12, 14] }],
    ["rect", { x: "17", y: "3", width: "4", height: "11" }, { r: "grow", d: 0.2, o: [19, 14] }],
    ["path", { d: "M4 18v3M7 18v2M10 18v3M13 18v2M16 18v3M19 18v2" }, { r: "fade", d: 0.25 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18 4L20 4L20 13L18 13Z" }, { r: "grow", d: 0.2, o: [19, 14] }],
    ["path", { d: "M11 7.5L13 7.5L13 13L11 13Z" }, { r: "grow", d: 0.1, o: [12, 14] }],
    ["path", { d: "M4 11L6 11L6 13L4 13Z" }, { r: "grow", d: 0, o: [5, 14] }],
    ["rect", { x: "3", y: "10", width: "4", height: "4", fill: "none" }, { r: "grow", d: 0, o: [5, 14] }],
    ["rect", { x: "10", y: "6.5", width: "4", height: "7.5", fill: "none" }, { r: "grow", d: 0.1, o: [12, 14] }],
    ["rect", { x: "17", y: "3", width: "4", height: "11", fill: "none" }, { r: "grow", d: 0.2, o: [19, 14] }],
    ["path", { d: "M4 18v3M7 18v2M10 18v3M13 18v2M16 18v3M19 18v2", fill: "none" }, { r: "fade", d: 0.25 }],
  ],
});
