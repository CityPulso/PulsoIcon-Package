import { icon } from "../icon.js";

// Drawn after Simple Icons "laragon" (CC0-1.0). Laragon is a trademark of its owner.

export const BrandLaragon = icon("BrandLaragon", "brand-laragon", {
  nodes: [
    ["path", { d: "M7 20v-5a7 7 0 0 1 14 0v5h-4v-3h-4v3z" }, { r: "press", a: 0.03, o: [14, 20] }],
    ["path", { d: "M7 14c-2.5 0-4 2-4 4.5V20" }, { r: "swing", d: 0.1, a: 14, o: [7, 14] }],
    ["path", { d: "M11.5 10c-1.5 1.5-1.5 4.5.5 6" }, { r: "swing", d: 0.05, a: -10, o: [11.5, 10] }],
    ["path", { d: "M9.5 12.5h.01" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M14 9L14.13 9.13L16.38 9.5L16.75 9.88L18.25 10.75L18.38 11.13L19.5 12.63L19.88 14.88L20 15L20 19L18 19L18 16.75L17.5 16.13L17.25 16L13 16L12.88 15.5L11.88 14.38L11.5 13.5L11.5 12.13L11.88 11.13L12.5 10.25L12.5 9.75L12.25 9.38L13.88 9.13Z",
      },
      { r: "press", a: 0.03, o: [14, 20] },
    ],
    ["path", { d: "M8.5 12.63L8.63 13L9 13.38L9.5 13.5L9.63 14.38L10.5 16L11.5 16.88L12 17L12 19L8 19L8 15L8.13 14.88Z" }, { r: "press", a: 0.03, o: [14, 20] }],
    ["path", { d: "M7 20v-5a7 7 0 0 1 14 0v5h-4v-3h-4v3z", fill: "none" }, { r: "press", a: 0.03, o: [14, 20] }],
    ["path", { d: "M7 14c-2.5 0-4 2-4 4.5V20", fill: "none" }, { r: "swing", d: 0.1, a: 14, o: [7, 14] }],
    ["path", { d: "M11.5 10c-1.5 1.5-1.5 4.5.5 6" }, { r: "swing", d: 0.05, a: -10, o: [11.5, 10] }, "cut"],
    ["path", { d: "M9.5 12.5h.01" }, undefined, "cut"],
  ],
});
