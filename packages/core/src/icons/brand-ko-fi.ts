import { icon } from "../icon.js";

export const BrandKoFi = icon("BrandKoFi", "brand-ko-fi", {
  nodes: [
    ["path", { d: "M3 7h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z" }, { r: "press", a: 0.04, o: [10, 13] }],
    ["path", { d: "M17 9h1.5a2.5 2.5 0 0 1 0 5H17" }, { r: "press", a: 0.04, o: [10, 13] }],
    ["path", { d: "M10 15l-2.2-2.2a1.3 1.3 0 0 1 2.2-1.6 1.3 1.3 0 0 1 2.2 1.6z" }, { r: "beat", d: 0.1, a: 0.2, o: [10, 13] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4 8L16 8L16 13.38L15.88 13.5L15.88 14.13L15.63 14.88L15 16L13.63 17.25L12.88 17.63L12.13 17.88L11.5 17.88L11.38 18L8.63 18L8.5 17.88L7.88 17.88L7.13 17.63L6 17L4.75 15.63L4.13 14.13L4.13 13.5L4 13.38Z",
      },
      { r: "press", a: 0.04, o: [10, 13] },
    ],
    ["path", { d: "M8.88 11.63L9.75 12.25L10.25 12.25L11.13 11.63L11.38 11.75L11.38 12.25L10 13.63L8.63 12.25L8.63 11.75Z" }, { r: "beat", d: 0.1, a: 0.2, o: [10, 13] }],
    ["path", { d: "M3 7h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z", fill: "none" }, { r: "press", a: 0.04, o: [10, 13] }],
    ["path", { d: "M17 9h1.5a2.5 2.5 0 0 1 0 5H17" }, { r: "press", a: 0.04, o: [10, 13] }, "line"],
    ["path", { d: "M10 15l-2.2-2.2a1.3 1.3 0 0 1 2.2-1.6 1.3 1.3 0 0 1 2.2 1.6z" }, { r: "beat", d: 0.1, a: 0.2, o: [10, 13] }, "cut"],
  ],
});
