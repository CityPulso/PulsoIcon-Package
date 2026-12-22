import { icon } from "../icon.js";

// Drawn after Simple Icons "griddotai" (CC0-1.0). Grid.ai is a trademark of its owner.

export const BrandGridAi = icon("BrandGridAi", "brand-grid-ai", {
  nodes: [
    ["path", { d: "M21 8V3H3v18h9" }, { r: "draw" }],
    ["path", { d: "M12 12h9v4.5h-4.5V21H12z" }, { r: "pop", d: 0.15, o: [16.5, 16.5] }],
    ["path", { d: "M16.5 16.5H21V21h-4.5" }, { r: "pop", d: 0.25, o: [18.75, 18.75] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13 13L20 13L20 15.5L16.25 15.5L16 15.63L15.5 16.25L15.5 20L13 20Z" }, { r: "pop", d: 0.15, o: [16.5, 16.5] }],
    ["path", { d: "M17.5 17.5L20 17.5L20 20L17.5 20Z" }, { r: "pop", d: 0.25, o: [18.75, 18.75] }],
    ["path", { d: "M21 8V3H3v18h9", fill: "none" }, { r: "draw" }],
    ["path", { d: "M12 12h9v4.5h-4.5V21H12z", fill: "none" }, { r: "pop", d: 0.15, o: [16.5, 16.5] }],
    ["path", { d: "M20.5 16.5L16.5 16.5L16.5 20.5" }, { r: "pop", d: 0.15, o: [16.5, 16.5] }, "cut"],
    ["path", { d: "M16.5 16.5H21V21h-4.5", fill: "none" }, { r: "pop", d: 0.25, o: [18.75, 18.75] }],
    ["path", { d: "M16.5 16.5L20.5 16.5" }, { r: "pop", d: 0.25, o: [18.75, 18.75] }, "cut"],
  ],
});
