import { icon } from "../icon.js";

// Drawn after Simple Icons "tuxedocomputers" (CC0-1.0). TUXEDO Computers is a trademark of its owner.
export const BrandTuxedoComputers = icon("BrandTuxedoComputers", "brand-tuxedo-computers", {
  nodes: [
    ["path", { d: "M3 4h15L8 20h13" }, { r: "draw" }],
    ["path", { d: "M7.5 4 17.5 20" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9.25 5L16.25 5L15.88 5.38L15 7L14.63 7.38L14 8.63L13.63 9L12.75 10.5L12.13 9.38L11.5 8.63L10.88 7.38L10.5 7L9.63 5.38Z" }, { r: "draw" }],
    ["path", { d: "M12.75 14.25L15.38 18.63L15.75 19L9.75 19L10.13 18.63Z" }, { r: "draw" }],
    ["path", { d: "M3 4h15L8 20h13", fill: "none" }, { r: "draw" }],
    ["path", { d: "M7.5 4 17.5 20", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
