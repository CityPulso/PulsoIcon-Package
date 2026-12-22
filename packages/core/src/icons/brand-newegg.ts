import { icon } from "../icon.js";

// Drawn after Simple Icons "newegg" (CC0-1.0). Newegg is a trademark of its owner.
export const BrandNewegg = icon("BrandNewegg", "brand-newegg", {
  nodes: [
    ["path", { d: "M10.5 12a5.5 7 0 1 0 11 0a5.5 7 0 1 0 -11 0" }, { r: "wobble", d: 0.2, a: 8, o: [16, 19] }],
    ["path", { d: "M12 5.2A5.5 7 0 0 0 12 18.8" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M8 5.2A5.5 7 0 0 0 8 18.8" }, { r: "draw" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M16 6L17.88 6.63L19.13 7.75L19.63 8.63L19.75 9.13L20.13 9.63L20.25 11L20.5 11.88L20.13 14.38L19.75 14.88L19.63 15.38L19.13 16.25L17.88 17.38L16 18L14.13 17.38L12.88 16.25L12.38 15.38L12.25 14.88L11.88 14.38L11.75 13L11.5 12.13L11.88 9.63L12.25 9.13L12.38 8.63L12.88 7.75L14.13 6.63Z",
      },
      { r: "wobble", d: 0.2, a: 8, o: [16, 19] },
    ],
    ["path", { d: "M10.5 12a5.5 7 0 1 0 11 0a5.5 7 0 1 0 -11 0", fill: "none" }, { r: "wobble", d: 0.2, a: 8, o: [16, 19] }],
    ["path", { d: "M12.11 16.95L12.82 17.56" }, { r: "wobble", d: 0.2, a: 8, o: [16, 19] }, "cut"],
    ["path", { d: "M12.82 6.44L12.11 7.05" }, { r: "wobble", d: 0.2, a: 8, o: [16, 19] }, "cut"],
    ["path", { d: "M12 5.2A5.5 7 0 0 0 12 18.8", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M8 5.2A5.5 7 0 0 0 8 18.8", fill: "none" }, { r: "draw" }],
  ],
});
