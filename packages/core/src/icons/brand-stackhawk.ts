import { icon } from "../icon.js";

// Drawn after Simple Icons "stackhawk" (CC0-1.0). StackHawk is a trademark of its owner.
export const BrandStackhawk = icon("BrandStackhawk", "brand-stackhawk", {
  nodes: [
    ["path", { d: "M5 9.5v-2l7-4 7 4v2" }, { r: "draw" }],
    ["path", { d: "M2.5 11c4 .5 7.5 2.5 9.5 6 2-3.5 5.5-5.5 9.5-6" }, { r: "float", d: 0.15, a: 1.5 }],
    ["path", { d: "M12 17v4M12 9.5v.01" }, { r: "float", d: 0.15, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4.63L17.88 8L18 8.13L18 9.75L18.5 10.38L19 10.5L16.75 11.25L14.5 12.63L12.63 14.38L12 15.25L11.38 14.38L9.5 12.63L7.25 11.25L5 10.5L5.5 10.38L6 9.75L6 8.13L6.13 8Z",
      },
      { r: "draw" },
    ],
    ["path", { d: "M5 9.5v-2l7-4 7 4v2", fill: "none" }, { r: "draw" }],
    ["path", { d: "M2.5 11c4 .5 7.5 2.5 9.5 6 2-3.5 5.5-5.5 9.5-6", fill: "none" }, { r: "float", d: 0.15, a: 1.5 }],
    ["path", { d: "M12 17v4M12 9.5v.01" }, { r: "float", d: 0.15, a: 1.5 }, "line"],
  ],
});
