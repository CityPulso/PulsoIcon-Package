import { icon } from "../icon.js";

// Drawn after Simple Icons "gnuicecat" (CC0-1.0). GNU IceCat is a trademark of its owner.
export const BrandGnuIcecat = icon("BrandGnuIcecat", "brand-gnu-icecat", {
  nodes: [
    ["path", { d: "M15.3 5.6A8.5 8.5 0 1 0 19.5 11" }, { r: "draw", o: [11, 13] }],
    ["path", { d: "M15.3 5.6 16 2.5l1.8 1.8h1.4l1.8-1.8v4c0 1.8-.5 3.3-1.5 4.5" }, { r: "wobble", d: 0.1, a: 8, o: [18, 7] }],
    ["path", { d: "M7.5 16.5a5 5 0 0 1 4.5-7" }, { r: "sway", d: 0.15, a: 10, o: [7.5, 16.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M16.63 4.5L17.5 5.25L19.5 5.25L20 4.88L20 7.25L19.88 7.38L19.75 8.5L19.13 9.88L18.5 10.75L18 16.25L14.5 19.75L12.88 19.88L12.75 20L11.75 20L11.63 20.13L10.63 20.13L10.5 20.25L9.5 20.25L5.38 17.63L3.88 13.13L3.88 12.75L4.13 12.38L4.38 11.38L5.25 9.38L5.5 8.38L9.88 5.75L10 5.88L10.75 5.88L11.63 6.13L12.38 6.13L13.25 6.38L15.5 6.63L16.25 6Z",
      },
      { r: "draw", o: [11, 13] },
    ],
    ["path", { d: "M15.3 5.6A8.5 8.5 0 1 0 19.5 11", fill: "none" }, { r: "draw", o: [11, 13] }],
    ["path", { d: "M15.3 5.6 16 2.5l1.8 1.8h1.4l1.8-1.8v4c0 1.8-.5 3.3-1.5 4.5", fill: "none" }, { r: "wobble", d: 0.1, a: 8, o: [18, 7] }],
    ["path", { d: "M7.5 16.5a5 5 0 0 1 4.5-7" }, { r: "sway", d: 0.15, a: 10, o: [7.5, 16.5] }, "cut"],
  ],
});
