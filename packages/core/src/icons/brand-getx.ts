import { icon } from "../icon.js";

// Drawn after Simple Icons "getx" (CC0-1.0). GetX is a trademark of its owner.
export const BrandGetx = icon("BrandGetx", "brand-getx", {
  nodes: [
    ["circle", { cx: "12", cy: "7", r: "3.5" }, { r: "pop", o: [12, 7] }],
    ["circle", { cx: "7", cy: "16", r: "3.5" }, { r: "pop", d: 0.1, o: [7, 16] }],
    ["circle", { cx: "17", cy: "16", r: "3.5" }, { r: "pop", d: 0.2, o: [17, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4.5L12.13 4.63L13 4.75L13.75 5.25L14.25 6L14.38 6.88L14.5 7L14.38 7.13L14.25 8L13.75 8.75L13 9.25L12.13 9.38L12 9.5L11.88 9.38L11 9.25L10.25 8.75L9.75 8L9.63 7.13L9.5 7L9.63 6.88L9.75 6L10.25 5.25L11 4.75L11.88 4.63Z",
      },
      { r: "pop", o: [12, 7] },
    ],
    [
      "path",
      {
        d: "M7 13.5L7.13 13.63L8 13.75L8.75 14.25L9.25 15L9.38 15.88L9.5 16L9.38 16.13L9.25 17L8.75 17.75L8 18.25L7.13 18.38L7 18.5L6.88 18.38L6 18.25L5.25 17.75L4.75 17L4.63 16.13L4.5 16L4.63 15.88L4.75 15L5.25 14.25L6 13.75L6.88 13.63Z",
      },
      { r: "pop", d: 0.1, o: [7, 16] },
    ],
    [
      "path",
      {
        d: "M17 13.5L17.13 13.63L18 13.75L18.75 14.25L19.25 15L19.38 15.88L19.5 16L19.38 16.13L19.25 17L18.75 17.75L18 18.25L17.13 18.38L17 18.5L16.88 18.38L16 18.25L15.25 17.75L14.75 17L14.63 16.13L14.5 16L14.63 15.88L14.75 15L15.25 14.25L16 13.75L16.88 13.63Z",
      },
      { r: "pop", d: 0.2, o: [17, 16] },
    ],
    ["circle", { cx: "12", cy: "7", r: "3.5", fill: "none" }, { r: "pop", o: [12, 7] }],
    ["circle", { cx: "7", cy: "16", r: "3.5", fill: "none" }, { r: "pop", d: 0.1, o: [7, 16] }],
    ["circle", { cx: "17", cy: "16", r: "3.5", fill: "none" }, { r: "pop", d: 0.2, o: [17, 16] }],
  ],
});
