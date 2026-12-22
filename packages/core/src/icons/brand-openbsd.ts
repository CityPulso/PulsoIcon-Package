import { icon } from "../icon.js";

// Drawn after Simple Icons "openbsd" (CC0-1.0). OpenBSD is a trademark of its owner.
export const BrandOpenbsd = icon("BrandOpenbsd", "brand-openbsd", {
  nodes: [
    ["circle", { cx: "13.5", cy: "12", r: "6" }, { r: "pulse", a: 0.12, o: [13.5, 12] }],
    ["path", { d: "M7.5 12 3 9v6z" }, { r: "sway", d: 0.1, o: [7.5, 12] }],
    ["path", { d: "M16 10.5h.01" }, { r: "blink", d: 0.2, o: [16, 10.5] }],
    [
      "path",
      { d: "M9.75 5.5L9 4.21M13.5 4.5L13.5 3M17.25 5.5L18 4.21M20 8.25L21.29 7.5M21 12L22.5 12M20 15.75L21.29 16.5M17.25 18.5L18 19.79M13.5 19.5L13.5 21M9.75 18.5L9 19.79" },
      { r: "pulse", a: 0.12, o: [13.5, 12] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M13.5 7L13.63 7.13L15.38 7.38L16.38 8.13L16.75 8.25L17.25 8.75L17.38 9.13L18.13 10.13L18.25 11.25L18.5 12L18.38 12.13L18.13 13.88L17.38 14.88L17.25 15.25L16.75 15.75L16.38 15.88L15.38 16.63L14.25 16.75L13.5 17L13.38 16.88L11.63 16.63L10.63 15.88L10.25 15.75L9.75 15.25L9.63 14.88L8.88 13.88L8.75 12.75L8.5 12L8.63 11.88L8.88 10.13L9.63 9.13L9.75 8.75L10.25 8.25L10.63 8.13L11.63 7.38L12.75 7.25Z",
      },
      { r: "pulse", a: 0.12, o: [13.5, 12] },
    ],
    ["circle", { cx: "13.5", cy: "12", r: "6", fill: "none" }, { r: "pulse", a: 0.12, o: [13.5, 12] }],
    ["path", { d: "M7.68 12.92L7.5 12L7.68 11.08" }, { r: "pulse", a: 0.12, o: [13.5, 12] }, "cut"],
    ["path", { d: "M7.5 12 3 9v6z" }, { r: "sway", d: 0.1, o: [7.5, 12] }, "line"],
    ["path", { d: "M16 10.5h.01" }, { r: "blink", d: 0.2, o: [16, 10.5] }, "cut"],
    [
      "path",
      {
        d: "M9.75 5.5L9 4.21M13.5 4.5L13.5 3M17.25 5.5L18 4.21M20 8.25L21.29 7.5M21 12L22.5 12M20 15.75L21.29 16.5M17.25 18.5L18 19.79M13.5 19.5L13.5 21M9.75 18.5L9 19.79",
        fill: "none",
      },
      { r: "pulse", a: 0.12, o: [13.5, 12] },
    ],
  ],
});
