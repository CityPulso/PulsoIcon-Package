import { icon } from "../icon.js";

// Drawn after Simple Icons "modal" (CC0-1.0). Modal is a trademark of its owner.
export const BrandModal = icon("BrandModal", "brand-modal", {
  nodes: [
    ["path", { d: "M2 16 6 8h4l-4 8z" }, { r: "press", a: 0.06, o: [12, 16] }],
    ["path", { d: "M22 16l-4-8h-4l4 8z" }, { r: "press", a: 0.06, o: [12, 16] }],
    ["path", { d: "M10 8l2 4 2-4" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M6.63 9L8.38 9L8 9.63L8 9.88L7.75 10.13L7.5 10.88L7.25 11.13L7 11.88L6.75 12.13L6.5 12.88L6.25 13.13L6 13.88L5.5 14.63L5.5 14.88L5.38 15L3.63 15Z" },
      { r: "press", a: 0.06, o: [12, 16] },
    ],
    [
      "path",
      {
        d: "M15.63 9L17.38 9L17.5 9.13L17.5 9.38L18 10.13L18 10.38L18.5 11.13L18.5 11.38L19 12.13L19 12.38L19.5 13.13L19.5 13.38L20.38 15L18.63 15L18.5 14.88L18.5 14.63L18 13.88L18 13.63L17.5 12.88L17.5 12.63L17 11.88L17 11.63L16.5 10.88L16.5 10.63Z",
      },
      { r: "press", a: 0.06, o: [12, 16] },
    ],
    ["path", { d: "M2 16 6 8h4l-4 8z", fill: "none" }, { r: "press", a: 0.06, o: [12, 16] }],
    ["path", { d: "M22 16l-4-8h-4l4 8z", fill: "none" }, { r: "press", a: 0.06, o: [12, 16] }],
    ["path", { d: "M10 8l2 4 2-4", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
