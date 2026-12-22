import { icon } from "../icon.js";

// Drawn after Simple Icons "ethers" (CC0-1.0). Ethers is a trademark of its owner.
export const BrandEthers = icon("BrandEthers", "brand-ethers", {
  nodes: [
    ["path", { d: "M7 17a4 4 0 0 1-.8-7.9A6 6 0 0 1 17.5 8" }, { r: "float", a: 1 }],
    ["path", { d: "M17.5 8a4.5 4.5 0 0 1 0 9 2.5 2.5 0 0 1 0-5" }, { r: "float", a: 1 }],
    ["path", { d: "M7 17h14.5" }, { r: "growX", d: 0.15, o: [7, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.63 5.5L13.13 5.63L14.63 6.25L15.75 7.13L16.38 8.25L17 8.88L17.63 9.13L18.75 9.25L19.63 9.75L20.25 10.38L20.75 11.25L20.75 11.75L21 12.5L20.88 12.63L20.75 13.75L20.25 14.63L19.63 15.25L18.75 15.75L18.25 15.75L17.5 16L16.5 15.63L16.13 15L16.13 14.63L16 14.5L16.38 13.5L17 13.13L17.38 13.13L18 12.88L18.5 12.25L18.38 11.5L17.75 11L16.38 11.13L15.5 11.63L14.63 12.5L14.13 13.38L14.13 13.88L14 14L14 15L14.13 15.13L14.13 15.63L14.38 16L7 16L6.88 15.88L5.88 15.75L5 15.13L4.5 14.5L4.13 13.38L4.25 12.13L4.63 11.5L4.63 11.25L5.5 10.5L6.75 10L7.13 9.63L7.75 7.88L8.88 6.63L10.13 5.88L10.5 5.88Z",
      },
      { r: "float", a: 1 },
    ],
    ["path", { d: "M7 17a4 4 0 0 1-.8-7.9A6 6 0 0 1 17.5 8", fill: "none" }, { r: "float", a: 1 }],
    ["path", { d: "M17.5 8a4.5 4.5 0 0 1 0 9 2.5 2.5 0 0 1 0-5", fill: "none" }, { r: "float", a: 1 }],
    ["path", { d: "M20.13 16.05L19.4 16.54" }, { r: "float", a: 1 }, "cut"],
    ["path", { d: "M15.93 16.4L15.73 16.27L15.19 15.46L15 14.5L15.19 13.54L15.73 12.73L16.34 12.33L16.54 12.19L17.5 12" }, { r: "float", a: 1 }, "cut"],
    ["path", { d: "M7 17h14.5", fill: "none" }, { r: "growX", d: 0.15, o: [7, 17] }],
  ],
});
