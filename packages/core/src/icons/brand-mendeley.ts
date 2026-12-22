import { icon } from "../icon.js";

// Drawn after Simple Icons "mendeley" (CC0-1.0). Mendeley is a trademark of its owner.
export const BrandMendeley = icon("BrandMendeley", "brand-mendeley", {
  nodes: [
    ["circle", { cx: "4.5", cy: "17", r: "2" }],
    ["circle", { cx: "19.5", cy: "17", r: "2" }],
    ["path", { d: "M4.5 15c0-4.5 2-8 4.5-8S12 9 12 10.5M19.5 15c0-4.5-2-8-4.5-8S12 9 12 10.5" }],
    ["circle", { cx: "12", cy: "14.5", r: "2.5" }, { r: "bounce", y: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 13L13 13.38L13.5 14.5L13.13 15.5L12 16L11 15.63L10.5 14.5L10.88 13.5Z" }, { r: "bounce", y: -1, a: 1.5 }],
    ["path", { d: "M4.5 16L5.13 16.25L5.5 17L5.25 17.63L4.5 18L3.88 17.75L3.5 17L3.75 16.38Z" }],
    ["path", { d: "M19.5 16L20.13 16.25L20.5 17L20.25 17.63L19.5 18L18.88 17.75L18.5 17L18.75 16.38Z" }],
    ["circle", { cx: "4.5", cy: "17", r: "2", fill: "none" }],
    ["circle", { cx: "19.5", cy: "17", r: "2", fill: "none" }],
    ["path", { d: "M4.5 15c0-4.5 2-8 4.5-8S12 9 12 10.5M19.5 15c0-4.5-2-8-4.5-8S12 9 12 10.5", fill: "none" }],
    ["circle", { cx: "12", cy: "14.5", r: "2.5", fill: "none" }, { r: "bounce", y: -1, a: 1.5 }],
  ],
});
