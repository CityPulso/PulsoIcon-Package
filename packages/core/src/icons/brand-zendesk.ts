import { icon } from "../icon.js";

// Drawn after Simple Icons "zendesk" (CC0-1.0). Zendesk is a trademark of its owner.

export const BrandZendesk = icon("BrandZendesk", "brand-zendesk", {
  nodes: [
    ["path", { d: "M2.5 4.5h8.5a4.25 4.25 0 0 1-8.5 0z" }, { r: "rise", a: 2, o: [6.75, 6.5] }],
    ["path", { d: "M11 9v10.5H2.5z" }, { r: "slide", x: -1, a: 1, o: [8, 16] }],
    ["path", { d: "M13 4.5h8.5L13 15z" }, { r: "slide", x: 1, a: 1, o: [16, 8] }],
    ["path", { d: "M13 19.5a4.25 4.25 0 0 1 8.5 0z" }, { r: "rise", d: 0.1, a: 2, o: [17.25, 17.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3.75 5.5L9.75 5.5L9.75 5.75L8.75 7L8 7.5L7.5 7.5L6.75 7.75L6.63 7.63L5.5 7.5L4.75 7L4.25 6.5L3.75 5.75Z" }, { r: "rise", a: 2, o: [6.75, 6.5] }],
    ["path", { d: "M14 5.5L19.38 5.5L14 12.13Z" }, { r: "slide", x: 1, a: 1, o: [16, 8] }],
    ["path", { d: "M10 11.88L10 18.5L4.63 18.5Z" }, { r: "slide", x: -1, a: 1, o: [8, 16] }],
    [
      "path",
      { d: "M17.25 16.25L17.38 16.38L18.5 16.5L19.25 17L19.75 17.5L20.25 18.25L20.25 18.5L14.25 18.5L14.25 18.25L15.25 17L16 16.5L16.5 16.5Z" },
      { r: "rise", d: 0.1, a: 2, o: [17.25, 17.5] },
    ],
    ["path", { d: "M2.5 4.5h8.5a4.25 4.25 0 0 1-8.5 0z", fill: "none" }, { r: "rise", a: 2, o: [6.75, 6.5] }],
    ["path", { d: "M11 9v10.5H2.5z", fill: "none" }, { r: "slide", x: -1, a: 1, o: [8, 16] }],
    ["path", { d: "M11 11.5L11 14.75" }, { r: "slide", x: -1, a: 1, o: [8, 16] }, "cut"],
    ["path", { d: "M13 4.5h8.5L13 15z", fill: "none" }, { r: "slide", x: 1, a: 1, o: [16, 8] }],
    ["path", { d: "M13 12.5L13 9.25" }, { r: "slide", x: 1, a: 1, o: [16, 8] }, "cut"],
    ["path", { d: "M13 19.5a4.25 4.25 0 0 1 8.5 0z", fill: "none" }, { r: "rise", d: 0.1, a: 2, o: [17.25, 17.5] }],
  ],
});
