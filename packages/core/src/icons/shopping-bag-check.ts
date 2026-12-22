import { icon } from "../icon.js";

export const ShoppingBagCheck = icon("ShoppingBagCheck", "shopping-bag-check", {
  nodes: [
    ["path", { d: "M16 10a4 4 0 0 1-8 0" }, { r: "redraw", d: 0.1, o: [12, 12] }],
    ["path", { d: "M3.103 6.034h17.794" }, { r: "swing", a: 8, o: [12, 2] }],
    ["path", { d: "M13 22H5a2 2 0 0 1-2-2V6.667a2 2 0 0 1 .4-1.2l2-2.667A2 2 0 0 1 7 2h10a2 2 0 0 1 1.6.8l2 2.667a2 2 0 0 1 .4 1.2V13" }, { r: "swing", a: 8, o: [12, 2] }],
    ["path", { d: "m16 18 2 2 4-4" }, { r: "draw", d: 0.15, o: [19, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.75 3L17.25 3L18 3.63L19 5L5 5L6 3.63Z" }, { r: "swing", a: 8, o: [12, 2] }],
    [
      "path",
      {
        d: "M4 7L20 7L20 12.88L16.25 12.88L16.25 12.5L16.75 11.75L16.88 10.63L17 10.5L17 9.75L16.25 9L15.75 9L15.13 9.5L14.88 10.13L14.75 11.13L14.13 12.13L13.13 12.75L12.13 12.88L12 13L11.88 12.88L10.88 12.75L9.88 12.13L9.25 11.13L9.13 10.13L8.88 9.5L8.25 9L7.5 9.13L7 9.75L7.13 11.25L7.38 12L8.13 13L8.25 13.38L8.63 13.75L9 13.88L10.25 14.75L11.38 14.88L11.5 15L13 14.88L12.88 15L12.88 21L4.88 21L4.5 20.88L4.13 20.5L4 20.13Z",
      },
      { r: "swing", a: 8, o: [12, 2] },
    ],
    ["path", { d: "M16 10a4 4 0 0 1-8 0" }, { r: "redraw", d: 0.1, o: [12, 12] }, "cut"],
    ["path", { d: "M3.103 6.034h17.794" }, { r: "swing", a: 8, o: [12, 2] }, "cut"],
    [
      "path",
      { d: "M13 22H5a2 2 0 0 1-2-2V6.667a2 2 0 0 1 .4-1.2l2-2.667A2 2 0 0 1 7 2h10a2 2 0 0 1 1.6.8l2 2.667a2 2 0 0 1 .4 1.2V13", fill: "none" },
      { r: "swing", a: 8, o: [12, 2] },
    ],
    ["path", { d: "m16 18 2 2 4-4", fill: "none" }, { r: "draw", d: 0.15, o: [19, 18] }],
  ],
});
