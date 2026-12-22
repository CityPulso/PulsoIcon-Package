import { icon } from "../icon.js";

// Drawn after Simple Icons "ryanair" (CC0-1.0). Ryanair is a trademark of its owner.
export const BrandRyanair = icon("BrandRyanair", "brand-ryanair", {
  nodes: [
    ["path", { d: "M5 4c-1 6.5.5 12 4 16.5" }, { r: "press", a: 0.03, o: [12, 12] }],
    ["path", { d: "M5 4c4 0 6 3 9 3.5s5 0 6.5.5" }, { r: "press", a: 0.03, o: [12, 12] }],
    ["path", { d: "M9 20.5 20.5 8" }, { r: "press", a: 0.03, o: [12, 12] }],
    ["path", { d: "M11 7v11" }, { r: "shake", d: 0.05, a: 0.6 }],
    ["path", { d: "M14 8.2v6.8" }, { r: "shake", d: 0.12, a: 0.6 }],
    ["path", { d: "M17 8.5v3.2" }, { r: "shake", d: 0.19, a: 0.6 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.88 5.13L6.25 5.13L7.88 5.63L10 6.75L10 18L9.13 18.88L8.38 17.88L7.38 15.88L7.38 15.63L6.88 14.75L6.88 14.38L6.25 12.63L6.25 12.13L5.88 10.75L5.88 9.63L5.75 9.5L5.75 6L5.88 5.88Z",
      },
      { r: "press", a: 0.03, o: [12, 12] },
    ],
    ["path", { d: "M12 7.88L12.63 8.25L13 8.25L13 14.75L12 15.75Z" }, { r: "shake", d: 0.05, a: 0.6 }],
    ["path", { d: "M5 4c-1 6.5.5 12 4 16.5", fill: "none" }, { r: "press", a: 0.03, o: [12, 12] }],
    ["path", { d: "M5 4c4 0 6 3 9 3.5s5 0 6.5.5", fill: "none" }, { r: "press", a: 0.03, o: [12, 12] }],
    ["path", { d: "M9 20.5 20.5 8", fill: "none" }, { r: "press", a: 0.03, o: [12, 12] }],
    ["path", { d: "M11 7v11" }, { r: "shake", d: 0.05, a: 0.6 }, "cut"],
    ["path", { d: "M14 8.2v6.8", fill: "none" }, { r: "shake", d: 0.12, a: 0.6 }],
    ["path", { d: "M14 13.06L14 14.27" }, { r: "shake", d: 0.12, a: 0.6 }, "cut"],
    ["path", { d: "M17 8.5v3.2", fill: "none" }, { r: "shake", d: 0.19, a: 0.6 }],
  ],
});
