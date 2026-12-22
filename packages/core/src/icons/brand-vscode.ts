import { icon } from "../icon.js";

export const BrandVscode = icon("BrandVscode", "brand-vscode", {
  nodes: [
    ["path", { d: "M16.5 3 21 5v14l-4.5 2" }, { r: "press", a: 0.04, o: [18, 12] }],
    ["path", { d: "M16.5 3v18" }, { r: "press", a: 0.04, o: [18, 12] }],
    ["path", { d: "M16.5 21 4 9.5 3 10.5v3l1 1L16.5 3" }, { r: "fold", d: 0.05, o: [16.5, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M17.5 4.5L18.38 5L20 5.63L20 18.38L18.38 19L17.5 19.5Z" }, { r: "press", a: 0.04, o: [18, 12] }],
    ["path", { d: "M15.38 5.38L15.5 5.38L15.5 18.75L8.25 12Z" }, { r: "fold", d: 0.05, o: [16.5, 12] }],
    ["path", { d: "M16.5 3 21 5v14l-4.5 2", fill: "none" }, { r: "press", a: 0.04, o: [18, 12] }],
    ["path", { d: "M16.5 3v18" }, { r: "press", a: 0.04, o: [18, 12] }, "line"],
    ["path", { d: "M16.5 21 4 9.5 3 10.5v3l1 1L16.5 3", fill: "none" }, { r: "fold", d: 0.05, o: [16.5, 12] }],
  ],
});
