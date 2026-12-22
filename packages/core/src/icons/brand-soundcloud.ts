import { icon } from "../icon.js";

export const BrandSoundcloud = icon("BrandSoundcloud", "brand-soundcloud", {
  nodes: [
    ["path", { d: "M11 18V8.6a5 5 0 0 1 7.6 3A3.2 3.2 0 0 1 19 18z" }, { r: "press", a: 0.04, o: [15, 13] }],
    ["path", { d: "M8 9v9" }, { r: "grow", d: 0.15, o: [8, 18] }],
    ["path", { d: "M5 11v7" }, { r: "grow", d: 0.1, o: [5, 18] }],
    ["path", { d: "M2 14v4" }, { r: "grow", d: 0.05, o: [2, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M13 8.88L14.5 8.88L15.63 9.25L16.75 10.13L17.25 10.88L17.63 12L18.13 12.5L19.5 12.75L20 13L20.63 13.63L21 14.63L20.88 15.5L20 16.63L19 17L12 17L12 9.25Z" },
      { r: "press", a: 0.04, o: [15, 13] },
    ],
    ["path", { d: "M11 18V8.6a5 5 0 0 1 7.6 3A3.2 3.2 0 0 1 19 18z", fill: "none" }, { r: "press", a: 0.04, o: [15, 13] }],
    ["path", { d: "M8 9v9", fill: "none" }, { r: "grow", d: 0.15, o: [8, 18] }],
    ["path", { d: "M5 11v7", fill: "none" }, { r: "grow", d: 0.1, o: [5, 18] }],
    ["path", { d: "M2 14v4", fill: "none" }, { r: "grow", d: 0.05, o: [2, 18] }],
  ],
});
