import { icon } from "../icon.js";

// Drawn after Simple Icons "nvidia" (CC0-1.0). NVIDIA is a trademark of its owner.
export const BrandNvidia = icon("BrandNvidia", "brand-nvidia", {
  nodes: [
    ["path", { d: "M12 5.5h9v13h-9" }, { r: "press", a: 0.05, o: [16.5, 12] }],
    ["path", { d: "M12 5.5C7 5.5 3.5 8.5 2 12c1.5 3.5 5 6.5 10 6.5" }, { r: "draw", o: [7, 12] }],
    ["path", { d: "M12 9c-2.5 0-4.5 1.3-5.5 3 1 1.7 3 3 5.5 3" }, { r: "draw", d: 0.15, o: [9, 12] }],
    ["path", { d: "M12 8.5c3 0 5 1.5 6 3.5-1.5 2.5-3.5 4-6 4" }, { r: "draw", d: 0.3, o: [15, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.5 6.5L20 6.5L20 17.5L11.5 17.5L11.38 17.38L9.75 17.25L7.5 16.5L6.25 15.75L4.25 13.88L3.13 12L4.25 10.13L5.75 8.63L7.5 7.5L7.75 7.5L8.75 7L10.25 6.75L10.38 6.63L11.38 6.63Z",
      },
      { r: "press", a: 0.05, o: [16.5, 12] },
    ],
    [
      "path",
      {
        d: "M12.75 9.63L13.38 9.63L14.88 10.13L15.63 10.63L16.75 11.88L16.75 12.13L16.5 12.5L15.13 13.88L13.88 14.63L13 14.88L12.88 14.5L12.25 14L11.38 14L11.25 13.88L9.88 13.63L8.88 13.13L7.75 12L8.88 10.88L9.88 10.38L11.25 10.13L11.38 10L12.25 10Z",
      },
      { r: "draw", d: 0.15, o: [9, 12] },
    ],
    ["path", { d: "M12 5.5h9v13h-9", fill: "none" }, { r: "press", a: 0.05, o: [16.5, 12] }],
    ["path", { d: "M12 5.5C7 5.5 3.5 8.5 2 12c1.5 3.5 5 6.5 10 6.5", fill: "none" }, { r: "draw", o: [7, 12] }],
    ["path", { d: "M12 9c-2.5 0-4.5 1.3-5.5 3 1 1.7 3 3 5.5 3" }, { r: "draw", d: 0.15, o: [9, 12] }, "cut"],
    ["path", { d: "M12 8.5c3 0 5 1.5 6 3.5-1.5 2.5-3.5 4-6 4" }, { r: "draw", d: 0.3, o: [15, 12] }, "cut"],
  ],
});
