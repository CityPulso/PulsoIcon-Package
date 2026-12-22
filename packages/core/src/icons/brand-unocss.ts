import { icon } from "../icon.js";

// Drawn after Simple Icons "unocss" (CC0-1.0). UnoCSS is a trademark of its owner.

export const BrandUnocss = icon("BrandUnocss", "brand-unocss", {
  nodes: [
    ["path", { d: "M14 10.5v-4a3.5 3.5 0 0 1 7 0v4z" }, { r: "drop", y: -1, a: 0.4, o: [17.5, 7] }],
    ["path", { d: "M3 13h7v3.5a3.5 3.5 0 0 1-7 0z" }, { r: "press", a: 0.05, o: [6.5, 20] }],
    ["circle", { cx: "17.5", cy: "16.5", r: "3.5" }, { r: "pop", d: 0.15, o: [17.5, 16.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M17.5 4L18.75 4.38L19.25 4.75L19.75 5.5L19.88 6.38L20 6.5L20 9.5L15 9.5L15 6.5L15.13 6.38L15.25 5.5L15.75 4.75L16.25 4.38Z" },
      { r: "drop", y: -1, a: 0.4, o: [17.5, 7] },
    ],
    [
      "path",
      { d: "M4 14L9 14L9 16.5L8.88 16.63L8.75 17.5L8.25 18.25L7.5 18.75L6.63 18.88L6.5 19L6.38 18.88L5.5 18.75L4.75 18.25L4.25 17.5L4.13 16.63L4 16.5Z" },
      { r: "press", a: 0.05, o: [6.5, 20] },
    ],
    [
      "path",
      {
        d: "M17.5 14L17.63 14.13L18.5 14.25L19.25 14.75L19.75 15.5L19.88 16.38L20 16.5L19.88 16.63L19.75 17.5L19.25 18.25L18.5 18.75L17.63 18.88L17.5 19L17.38 18.88L16.5 18.75L15.75 18.25L15.25 17.5L15.13 16.63L15 16.5L15.13 16.38L15.25 15.5L15.75 14.75L16.5 14.25L17.38 14.13Z",
      },
      { r: "pop", d: 0.15, o: [17.5, 16.5] },
    ],
    ["path", { d: "M14 10.5v-4a3.5 3.5 0 0 1 7 0v4z", fill: "none" }, { r: "drop", y: -1, a: 0.4, o: [17.5, 7] }],
    ["path", { d: "M3 13h7v3.5a3.5 3.5 0 0 1-7 0z", fill: "none" }, { r: "press", a: 0.05, o: [6.5, 20] }],
    ["circle", { cx: "17.5", cy: "16.5", r: "3.5", fill: "none" }, { r: "pop", d: 0.15, o: [17.5, 16.5] }],
  ],
});
