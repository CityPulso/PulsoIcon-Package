import { icon } from "../icon.js";

// Drawn after Simple Icons "simplelogin" (CC0-1.0). SimpleLogin is a trademark of its owner.
export const BrandSimplelogin = icon("BrandSimplelogin", "brand-simplelogin", {
  nodes: [
    ["path", { d: "M11 5h9a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-4" }, { r: "slide", x: 1, y: -1, a: 1 }],
    ["path", { d: "M11.5 6l4.75 3.5L21 6" }, { r: "slide", x: 1, y: -1, a: 1 }],
    ["path", { d: "M8 21s5.5-2 5.5-7V9.5L8 7.5l-5.5 2V14c0 5 5.5 7 5.5 7z" }, { r: "press", a: 0.06, o: [8, 14] }],
    ["path", { d: "m5.5 14 1.75 1.75L10.5 12.5" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13.25 6L19.25 6L16.25 8.25Z" }, { r: "slide", x: 1, y: -1, a: 1 }],
    [
      "path",
      {
        d: "M7.75 8.63L8.25 8.63L8.63 8.88L10 9.25L10.63 9.63L12.5 10.25L12.5 14.13L12.38 14.25L12.25 15.63L11.88 16.25L11.88 16.5L11.13 17.63L10.13 18.63L8.13 19.88L7.88 19.88L6.75 19.25L5.88 18.63L4.88 17.63L4.25 16.75L3.75 15.63L3.63 14.25L3.5 14.13L3.5 10.25L5.38 9.63L6 9.25L7.38 8.88Z",
      },
      { r: "press", a: 0.06, o: [8, 14] },
    ],
    ["path", { d: "M11 5h9a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-4", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1 }],
    ["path", { d: "M11.5 6l4.75 3.5L21 6", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1 }],
    ["path", { d: "M13.28 7.31L14.27 8.04" }, { r: "slide", x: 1, y: -1, a: 1 }, "cut"],
    ["path", { d: "M8 21s5.5-2 5.5-7V9.5L8 7.5l-5.5 2V14c0 5 5.5 7 5.5 7z", fill: "none" }, { r: "press", a: 0.06, o: [8, 14] }],
    ["path", { d: "M13.04 9.33L12.13 9" }, { r: "press", a: 0.06, o: [8, 14] }, "cut"],
    ["path", { d: "m5.5 14 1.75 1.75L10.5 12.5" }, { r: "draw", d: 0.15 }, "cut"],
  ],
});
