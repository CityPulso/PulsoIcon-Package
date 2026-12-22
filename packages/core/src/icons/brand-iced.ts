import { icon } from "../icon.js";

// Drawn after Simple Icons "iced" (CC0-1.0). Iced is a trademark of its owner.

export const BrandIced = icon("BrandIced", "brand-iced", {
  nodes: [
    ["path", { d: "M3 12.5l5.5-3 5.5 3v6l-5.5 3-5.5-3zM3 12.5l5.5 3 5.5-3M8.5 15.5v6" }, { r: "slide", x: -1, y: 1, a: 1, o: [8.5, 15.5] }],
    ["path", { d: "M15 3 9.5 8.5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M21 3l-7.5 7.5" }, { r: "draw", d: 0.18 }],
    ["path", { d: "M21 8.5l-5 5" }, { r: "draw", d: 0.26 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M8.5 10.63L9.25 11.13L10.63 11.75L11.5 12.38L12 12.5L11.5 12.63L10.63 13.25L9.25 13.88L8.5 14.38L8 14.13L5.5 12.63L5 12.5L5.5 12.38L6.38 11.75L7.75 11.13Z" },
      { r: "slide", x: -1, y: 1, a: 1, o: [8.5, 15.5] },
    ],
    ["path", { d: "M4 14.25L5.13 14.75L6 15.38L6.5 15.5L7.5 16.13L7.5 19.75L6.38 19.25L5.5 18.63L5 18.5L4 17.88Z" }, { r: "slide", x: -1, y: 1, a: 1, o: [8.5, 15.5] }],
    ["path", { d: "M12.88 14.25L13 14.25L13 17.88L12.25 18.38L11.5 18.63L10.63 19.25L9.5 19.75L9.5 16.13Z" }, { r: "slide", x: -1, y: 1, a: 1, o: [8.5, 15.5] }],
    ["path", { d: "M3 12.5l5.5-3 5.5 3v6l-5.5 3-5.5-3zM3 12.5l5.5 3 5.5-3M8.5 15.5v6", fill: "none" }, { r: "slide", x: -1, y: 1, a: 1, o: [8.5, 15.5] }],
    ["path", { d: "M4.06 13.08L8.5 15.5L12.94 13.08" }, { r: "slide", x: -1, y: 1, a: 1, o: [8.5, 15.5] }, "cut"],
    ["path", { d: "M8.5 15.5L8.5 20.25" }, { r: "slide", x: -1, y: 1, a: 1, o: [8.5, 15.5] }, "cut"],
    ["path", { d: "M15 3 9.5 8.5", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M21 3l-7.5 7.5", fill: "none" }, { r: "draw", d: 0.18 }],
    ["path", { d: "M21 8.5l-5 5", fill: "none" }, { r: "draw", d: 0.26 }],
  ],
});
