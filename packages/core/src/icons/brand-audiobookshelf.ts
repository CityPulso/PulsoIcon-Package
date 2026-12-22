import { icon } from "../icon.js";

// Drawn after Simple Icons "audiobookshelf" (CC0-1.0). Audiobookshelf is a trademark of its owner.
export const BrandAudiobookshelf = icon("BrandAudiobookshelf", "brand-audiobookshelf", {
  nodes: [
    ["path", { d: "M3.5 18v-6a8.5 8.5 0 0 1 17 0v6" }, { r: "draw" }],
    ["path", { d: "M3.5 14v5" }],
    ["path", { d: "M20.5 14v5" }],
    ["rect", { x: "8", y: "11", width: "8", height: "10", rx: "1" }, { r: "rise", a: 2, d: 0.15 }],
    ["path", { d: "M12 11v10" }, { r: "rise", a: 2, d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 12L11 12L11 20L9 20Z" }, { r: "rise", a: 2, d: 0.15 }],
    ["path", { d: "M13 12L15 12L15 20L13 20Z" }, { r: "rise", a: 2, d: 0.15 }],
    ["path", { d: "M3.5 18v-6a8.5 8.5 0 0 1 17 0v6", fill: "none" }, { r: "draw" }],
    ["path", { d: "M3.5 14v5", fill: "none" }],
    ["path", { d: "M20.5 14v5", fill: "none" }],
    ["rect", { x: "8", y: "11", width: "8", height: "10", rx: "1", fill: "none" }, { r: "rise", a: 2, d: 0.15 }],
    ["path", { d: "M12 11v10" }, { r: "rise", a: 2, d: 0.15 }, "cut"],
  ],
});
