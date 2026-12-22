import { icon } from "../icon.js";

// Drawn after Simple Icons "bruno" (CC0-1.0). Bruno is a trademark of its owner.
export const BrandBruno = icon("BrandBruno", "brand-bruno", {
  nodes: [
    ["path", { d: "M7.5 6c1.5-2 7.5-2 9 0" }],
    ["path", { d: "M7.5 6C5 5 2.5 7 3 11c.3 2 2 3 3.5 2" }, { r: "swing", a: 12, o: [7.5, 6] }],
    ["path", { d: "M16.5 6c2.5-1 5 1 4.5 5-.3 2-2 3-3.5 2" }, { r: "swing", d: 0.05, a: -12, o: [16.5, 6] }],
    ["path", { d: "M7 9v3c0 5 2.5 8 5 8s5-3 5-8V9" }],
    ["path", { d: "M11 14.5l1 1 1-1" }, { r: "pop", d: 0.2, o: [12, 15] }],
    ["path", { d: "M10 11h.01M14 11h.01" }, { r: "blink", d: 0.3, o: [12, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.5 5.5L12.5 5.5L12.63 5.63L14.13 5.75L15.25 6.25L16.25 7L17 7L17.63 6.75L18.75 7L19.13 7.25L19.63 8L20 9.25L20 11L19.88 11.38L19.38 12.13L18.88 12.38L18.5 12.38L18 12.13L18 8.75L17.88 8.5L17.25 8L16.75 8L16.13 8.5L16 8.75L16 12.75L15.88 12.88L15.88 13.88L15.75 14L15.5 15.5L14.88 16.88L14.38 17.63L13.25 18.63L12.13 19L11 18.75L10.38 18.38L9.63 17.63L8.75 16.13L8.38 15.13L8.38 14.63L8.13 13.88L8.13 12.88L8 12.75L8 8.75L7.5 8.13L6.75 8L6 8.75L6 12.13L5.5 12.38L5.13 12.38L4.63 12.13L4.38 11.88L4 11L4 9.25L4.13 9.13L4.13 8.63L4.88 7.25L6 6.75L6.38 6.75L7 7L7.75 7L8.75 6.25L9.5 5.88L10.38 5.75L10.5 5.63L11.38 5.63Z",
      },
    ],
    ["path", { d: "M7.5 6c1.5-2 7.5-2 9 0", fill: "none" }],
    ["path", { d: "M7.5 6C5 5 2.5 7 3 11c.3 2 2 3 3.5 2", fill: "none" }, { r: "swing", a: 12, o: [7.5, 6] }],
    ["path", { d: "M16.5 6c2.5-1 5 1 4.5 5-.3 2-2 3-3.5 2", fill: "none" }, { r: "swing", d: 0.05, a: -12, o: [16.5, 6] }],
    ["path", { d: "M7 9v3c0 5 2.5 8 5 8s5-3 5-8V9", fill: "none" }],
    ["path", { d: "M7 9L7 12L7.1 13.56" }, undefined, "cut"],
    ["path", { d: "M16.9 13.56L17 12L17 9" }, undefined, "cut"],
    ["path", { d: "M11 14.5l1 1 1-1" }, { r: "pop", d: 0.2, o: [12, 15] }, "cut"],
    ["path", { d: "M10 11h.01M14 11h.01" }, { r: "blink", d: 0.3, o: [12, 11] }, "cut"],
  ],
});
