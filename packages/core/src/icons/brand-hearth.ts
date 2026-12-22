import { icon } from "../icon.js";

// Drawn after Simple Icons "hearth" (CC0-1.0). Hearth is a trademark of its owner.

export const BrandHearth = icon("BrandHearth", "brand-hearth", {
  text: true,
  nodes: [
    ["path", { d: "M5 3v18" }, { r: "draw" }],
    ["path", { d: "M5 12l6-3.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M11 21V8.5l8 3.5v9z" }, { r: "rise", d: 0.1, a: 2, o: [15, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 10L12.88 10.5L13.75 10.75L16.88 12.25L18 12.63L18 20L12 20Z" }, { r: "rise", d: 0.1, a: 2, o: [15, 21] }],
    ["path", { d: "M5 3v18", fill: "none" }, { r: "draw" }],
    ["path", { d: "M5 12l6-3.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M11 21V8.5l8 3.5v9z", fill: "none" }, { r: "rise", d: 0.1, a: 2, o: [15, 21] }],
  ],
});
