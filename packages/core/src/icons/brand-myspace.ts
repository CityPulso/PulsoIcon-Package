import { icon } from "../icon.js";

// Drawn after Simple Icons "myspace" (CC0-1.0). Myspace is a trademark of its owner.
export const BrandMyspace = icon("BrandMyspace", "brand-myspace", {
  nodes: [
    ["circle", { cx: "5", cy: "10", r: "2" }, { r: "bounce", y: -1, a: 1 }],
    ["path", { d: "M2 18v-1.5a3 3 0 0 1 6 0V18" }],
    ["circle", { cx: "11.5", cy: "8.5", r: "2.5" }, { r: "bounce", d: 0.1, y: -1, a: 1 }],
    ["path", { d: "M8 18v-2a3.5 3.5 0 0 1 7 0v2" }],
    ["circle", { cx: "18.5", cy: "7.5", r: "3" }, { r: "bounce", d: 0.2, y: -1, a: 1 }],
    ["path", { d: "M14.5 18v-2a4 4 0 0 1 8 0v2" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M18.5 5.5L19.63 5.88L20.13 6.38L20.5 7.5L20.13 8.63L19.63 9.13L18.5 9.5L17.38 9.13L16.88 8.63L16.5 7.5L16.88 6.38L17.38 5.88Z" },
      { r: "bounce", d: 0.2, y: -1, a: 1 },
    ],
    ["path", { d: "M11.5 7L12.5 7.38L13 8.5L12.63 9.5L11.5 10L10.5 9.63L10 8.5L10.38 7.5Z" }, { r: "bounce", d: 0.1, y: -1, a: 1 }],
    ["path", { d: "M5 9L5.63 9.25L6 10L5.75 10.63L5 11L4.38 10.75L4 10L4.25 9.38Z" }, { r: "bounce", y: -1, a: 1 }],
    [
      "path",
      { d: "M14.88 9.13L15.25 9.88L16.13 10.75L17.13 11.25L16.5 11.38L15.5 12.13L15.13 12.25L14.63 12.75L13.38 11.88L12.75 11.75L13.5 11.38L14.38 10.5L14.88 9.63Z" },
      { r: "bounce", d: 0.1, y: -1, a: 1 },
    ],
    ["circle", { cx: "5", cy: "10", r: "2", fill: "none" }, { r: "bounce", y: -1, a: 1 }],
    ["path", { d: "M2 18v-1.5a3 3 0 0 1 6 0V18", fill: "none" }],
    ["circle", { cx: "11.5", cy: "8.5", r: "2.5", fill: "none" }, { r: "bounce", d: 0.1, y: -1, a: 1 }],
    ["path", { d: "M14 8.5L13.81 9.46L13.27 10.27L12.46 10.81L11.74 10.95" }, { r: "bounce", d: 0.1, y: -1, a: 1 }, "cut"],
    ["path", { d: "M8 18v-2a3.5 3.5 0 0 1 7 0v2", fill: "none" }],
    ["circle", { cx: "18.5", cy: "7.5", r: "3", fill: "none" }, { r: "bounce", d: 0.2, y: -1, a: 1 }],
    ["path", { d: "M18.73 10.45L18.5 10.5L17.35 10.27L16.38 9.62L15.73 8.65L15.55 7.73" }, { r: "bounce", d: 0.2, y: -1, a: 1 }, "cut"],
    ["path", { d: "M14.5 18v-2a4 4 0 0 1 8 0v2", fill: "none" }],
  ],
});
