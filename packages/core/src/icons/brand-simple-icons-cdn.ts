import { icon } from "../icon.js";

// Drawn after Simple Icons "simpleiconscdn" (CC0-1.0). Simple Icons CDN is a trademark of its owner.
export const BrandSimpleIconsCdn = icon("BrandSimpleIconsCdn", "brand-simple-icons-cdn", {
  nodes: [
    ["circle", { cx: "12", cy: "4.5", r: "2.5" }, { r: "pop", o: [12, 4.5] }],
    ["path", { d: "M14.5 4.5c2 0 3 1.25 3 2.75S16.5 10 14.5 10H12" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M8.5 11.5A4.5 4.5 0 0 0 7 20.5h10a4.5 4.5 0 0 0 1-8.9" }],
    ["path", { d: "M10 13.5v4" }],
    ["path", { d: "M14 13.5v4" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 3L13 3.38L13.5 4.5L13.13 5.5L12 6L11 5.63L10.5 4.5L10.88 3.5Z" }, { r: "pop", o: [12, 4.5] }],
    ["circle", { cx: "12", cy: "4.5", r: "2.5", fill: "none" }, { r: "pop", o: [12, 4.5] }],
    ["path", { d: "M14.5 4.5c2 0 3 1.25 3 2.75S16.5 10 14.5 10H12", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M8.5 11.5A4.5 4.5 0 0 0 7 20.5h10a4.5 4.5 0 0 0 1-8.9", fill: "none" }],
    ["path", { d: "M10 13.5v4", fill: "none" }],
    ["path", { d: "M14 13.5v4", fill: "none" }],
  ],
});
