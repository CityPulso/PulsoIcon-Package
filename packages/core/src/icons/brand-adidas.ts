import { icon } from "../icon.js";

// Drawn after Simple Icons "adidas" (CC0-1.0). Adidas is a trademark of its owner.
export const BrandAdidas = icon("BrandAdidas", "brand-adidas", {
  nodes: [
    ["polygon", { points: "6.13 13.98 8.35 17.83 3.38 17.83 2.4 16.13" }, { r: "grow", o: [12, 18] }],
    ["polygon", { points: "14.97 17.83 10.38 9.87 6.65 12.02 10 17.83" }, { r: "grow", d: 0.1, o: [12, 18] }],
    ["polygon", { points: "21.6 17.83 14.64 5.77 10.92 7.92 16.63 17.83" }, { r: "grow", d: 0.2, o: [12, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M14.25 7.13L19.88 16.88L17.25 16.88L13.38 10.25L13.13 9.63L12.5 8.75L12.25 8.25L13.38 7.75Z" }, { r: "grow", d: 0.2, o: [12, 18] }],
    ["path", { d: "M10 11.25L13.25 16.88L10.63 16.88L9.25 14.38L8.63 13.5L8 12.38Z" }, { r: "grow", d: 0.1, o: [12, 18] }],
    ["polygon", { points: "6.13 13.98 8.35 17.83 3.38 17.83 2.4 16.13", fill: "none" }, { r: "grow", o: [12, 18] }],
    ["polygon", { points: "14.97 17.83 10.38 9.87 6.65 12.02 10 17.83", fill: "none" }, { r: "grow", d: 0.1, o: [12, 18] }],
    ["path", { d: "M14.35 16.75L10.63 10.3" }, { r: "grow", d: 0.1, o: [12, 18] }, "cut"],
    ["path", { d: "M7.27 13.1L9.63 17.18" }, { r: "grow", d: 0.1, o: [12, 18] }, "cut"],
    ["polygon", { points: "21.6 17.83 14.64 5.77 10.92 7.92 16.63 17.83", fill: "none" }, { r: "grow", d: 0.2, o: [12, 18] }],
    ["path", { d: "M11.54 9L16.26 17.18" }, { r: "grow", d: 0.2, o: [12, 18] }, "cut"],
  ],
});
