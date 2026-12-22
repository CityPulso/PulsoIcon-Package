import { icon } from "../icon.js";

// Drawn after Simple Icons "norton" (CC0-1.0). Norton is a trademark of its owner.
export const BrandNorton = icon("BrandNorton", "brand-norton", {
  nodes: [
    ["path", { d: "M16.5 4.2A9 9 0 1 0 21 12" }, { r: "draw" }],
    ["path", { d: "M7.5 11.5l3.5 3.5L20 5" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10.88 4.13L13.63 4.63L13.75 4.75L14.25 4.75L14.38 4.88L14.88 4.88L15 5L15.5 5L15.63 5.13L16.13 5.13L16.25 5.25L16.88 5.25L17.5 6.25L11 13.5L8 10.63L7.25 10.5L6.63 11L6.5 11.25L6.63 12L10.5 15.88L10.75 16L11.5 15.88L18.5 8.13L20.38 11.25L20.13 11.5L19.63 12.63L19.63 13L18.25 16.88L14.13 19.63L9 19.38L5.25 16.13L5 15.5L5 14.88L4.63 13.63L4.13 10.88L4.5 10.38L4.63 9.88L6.38 6.38Z",
      },
      { r: "draw" },
    ],
    ["path", { d: "M16.5 4.2A9 9 0 1 0 21 12", fill: "none" }, { r: "draw" }],
    ["path", { d: "M7.5 11.5l3.5 3.5L20 5", fill: "none" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M7.5 11.5L11 15L17.33 7.96" }, { r: "draw", d: 0.2 }, "cut"],
  ],
});
