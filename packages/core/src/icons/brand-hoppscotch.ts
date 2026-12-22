import { icon } from "../icon.js";

// Drawn after Simple Icons "hoppscotch" (CC0-1.0). Hoppscotch is a trademark of its owner.

export const BrandHoppscotch = icon("BrandHoppscotch", "brand-hoppscotch", {
  nodes: [
    ["circle", { cx: "12", cy: "12", r: "6" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "3.5", transform: "rotate(-25 12 12)" }, { r: "turn", a: 20, o: [12, 12] }],
    ["path", { d: "M10 10h.01M14 12.5h.01" }, { r: "pop", d: 0.2, o: [12, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.38 9.5L15.75 9.75L16.5 10L16.63 10.13L16.75 11.25L17 12L16.88 12.13L16.63 13.88L15.75 14.25L12.75 14.38L12.63 14.5L8.25 14.25L7.5 14L7.38 13.88L7.25 12.75L7 12L7.13 11.88L7.38 10.13L8.25 9.75L9 9.75L9.13 10.5L9.75 11L10.25 11L11 10.25L11 9.75L10.88 9.63L11.25 9.63Z",
      },
      { r: "turn", a: 20, o: [12, 12] },
    ],
    ["circle", { cx: "12", cy: "12", r: "6", fill: "none" }, { r: "press", a: 0.05, o: [12, 12] }],
    ["ellipse", { cx: "12", cy: "12", rx: "10", ry: "3.5", transform: "rotate(-25 12 12)", fill: "none" }, { r: "turn", a: 20, o: [12, 12] }],
    ["path", { d: "M10 10h.01M14 12.5h.01" }, { r: "pop", d: 0.2, o: [12, 11] }, "cut"],
  ],
});
