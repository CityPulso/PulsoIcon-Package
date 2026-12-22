import { icon } from "../icon.js";

// Drawn after Simple Icons "dask" (CC0-1.0). Dask is a trademark of its owner.
export const BrandDask = icon("BrandDask", "brand-dask", {
  nodes: [
    ["path", { d: "M8.5 14.88L4 17.5V6.5L10 3.0V7.12" }, { r: "float", d: 0, a: 1.2, o: [7, 11.5] }],
    ["path", { d: "M13 16.38L8.5 19V8L14.5 4.5V8.62" }, { r: "float", d: 0.08, a: 1.2, o: [11.5, 13] }],
    ["path", { d: "M13 9.5 19 6.0v11l-6 3.5z" }, { r: "float", d: 0.16, a: 1.2, o: [16, 14] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 4.75L9 6.63L8 7.13L7.5 7.75L7.5 14.38L5 15.75L5 7.13Z" }, { r: "float", d: 0, a: 1.2, o: [7, 11.5] }],
    ["path", { d: "M13.5 6.25L13.5 8.13L12.5 8.63L12 9.25L12 15.88L9.5 17.25L9.5 8.63Z" }, { r: "float", d: 0.08, a: 1.2, o: [11.5, 13] }],
    ["path", { d: "M18 7.75L18 16.5L14 18.75L14 10.13Z" }, { r: "float", d: 0.16, a: 1.2, o: [16, 14] }],
    ["path", { d: "M8.5 14.88L4 17.5V6.5L10 3.0V7.12", fill: "none" }, { r: "float", d: 0, a: 1.2, o: [7, 11.5] }],
    ["path", { d: "M13 16.38L8.5 19V8L14.5 4.5V8.62", fill: "none" }, { r: "float", d: 0.08, a: 1.2, o: [11.5, 13] }],
    ["path", { d: "M8.5 15.75L8.5 8L10.86 6.63" }, { r: "float", d: 0.08, a: 1.2, o: [11.5, 13] }, "cut"],
    ["path", { d: "M13 9.5 19 6.0v11l-6 3.5z", fill: "none" }, { r: "float", d: 0.16, a: 1.2, o: [16, 14] }],
    ["path", { d: "M13 9.5L15.36 8.13" }, { r: "float", d: 0.16, a: 1.2, o: [16, 14] }, "cut"],
    ["path", { d: "M13 17.25L13 9.5" }, { r: "float", d: 0.16, a: 1.2, o: [16, 14] }, "cut"],
  ],
});
