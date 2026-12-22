import { icon } from "../icon.js";

// Drawn after Simple Icons "timescale" (CC0-1.0). Timescale is a trademark of its owner.

export const BrandTimescale = icon("BrandTimescale", "brand-timescale", {
  nodes: [
    ["circle", { cx: "12", cy: "11.5", r: "6" }, { r: "press", a: 0.04, o: [12, 11.5] }],
    ["path", { d: "M12 8.5v3l2 1.5" }, { r: "turn", a: 40, o: [12, 11.5] }],
    ["path", { d: "M4.5 7a9 9 0 0 1 3-3.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19.5 7a9 9 0 0 0-3-3.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M3.5 11.5a8.5 8.5 0 0 0 1.5 5" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M20.5 11.5a8.5 8.5 0 0 1-1.5 5" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M8.5 19.5L12 21l3.5-1.5" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 6.5L12.13 6.63L13.88 6.88L14.88 7.63L15.25 7.75L15.75 8.25L15.88 8.63L16.63 9.63L16.75 10.75L17 11.5L16.88 11.63L16.63 13.38L15.88 14.38L15.75 14.75L15.25 15.25L14.88 15.38L13.88 16.13L12.75 16.25L12 16.5L11.88 16.38L10.13 16.13L9.13 15.38L8.75 15.25L8.25 14.75L8.13 14.38L7.38 13.38L7.25 12.25L7 11.5L7.13 11.38L7.38 9.63L8.13 8.63L8.25 8.25L8.75 7.75L9.13 7.63L10.13 6.88L11.25 6.75Z",
      },
      { r: "press", a: 0.04, o: [12, 11.5] },
    ],
    ["circle", { cx: "12", cy: "11.5", r: "6", fill: "none" }, { r: "press", a: 0.04, o: [12, 11.5] }],
    ["path", { d: "M12 8.5v3l2 1.5" }, { r: "turn", a: 40, o: [12, 11.5] }, "cut"],
    ["path", { d: "M4.5 7a9 9 0 0 1 3-3.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19.5 7a9 9 0 0 0-3-3.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M3.5 11.5a8.5 8.5 0 0 0 1.5 5", fill: "none" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M20.5 11.5a8.5 8.5 0 0 1-1.5 5", fill: "none" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M8.5 19.5L12 21l3.5-1.5", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
