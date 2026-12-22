import { icon } from "../icon.js";

// Drawn after Simple Icons "osf" (CC0-1.0). OSF is a trademark of its owner.
export const BrandOsf = icon("BrandOsf", "brand-osf", {
  svg: { r: "spin", a: 90 },
  nodes: [
    ["circle", { cx: "18.5", cy: "12.0", r: "1.5" }],
    ["circle", { cx: "16.6", cy: "16.6", r: "2.25" }],
    ["circle", { cx: "12.0", cy: "18.5", r: "1.5" }],
    ["circle", { cx: "7.4", cy: "16.6", r: "2.25" }],
    ["circle", { cx: "5.5", cy: "12.0", r: "1.5" }],
    ["circle", { cx: "7.4", cy: "7.4", r: "2.25" }],
    ["circle", { cx: "12.0", cy: "5.5", r: "1.5" }],
    ["circle", { cx: "16.6", cy: "7.4", r: "2.25" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10.63 7.63L11.5 8L12.5 8L13.38 7.63L13.5 8.5L14.13 9.5L15 10.25L15.88 10.63L16.38 10.63L16 11.5L16 12.5L16.38 13.38L15.5 13.5L14.5 14.13L13.75 15L13.38 15.88L13.38 16.38L12.5 16L11.5 16L10.63 16.38L10.5 15.5L9.88 14.5L9 13.75L8.13 13.38L7.63 13.38L8 12.5L8 11.5L7.63 10.63L8.5 10.5L9.5 9.88L10.25 9L10.63 8.13Z",
      },
    ],
    ["circle", { cx: "18.5", cy: "12.0", r: "1.5", fill: "none" }],
    ["circle", { cx: "16.6", cy: "16.6", r: "2.25", fill: "none" }],
    ["circle", { cx: "12.0", cy: "18.5", r: "1.5", fill: "none" }],
    ["circle", { cx: "7.4", cy: "16.6", r: "2.25", fill: "none" }],
    ["circle", { cx: "5.5", cy: "12.0", r: "1.5", fill: "none" }],
    ["circle", { cx: "7.4", cy: "7.4", r: "2.25", fill: "none" }],
    ["circle", { cx: "12.0", cy: "5.5", r: "1.5", fill: "none" }],
    ["circle", { cx: "16.6", cy: "7.4", r: "2.25", fill: "none" }],
  ],
});
