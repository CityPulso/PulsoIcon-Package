import { icon } from "../icon.js";

// Drawn after Simple Icons "filedotio" (CC0-1.0). File.io is a trademark of its owner.
export const BrandFileIo = icon("BrandFileIo", "brand-file-io", {
  nodes: [
    ["path", { d: "M7 5.5l11-3a1.5 1.5 0 0 1 2 1.4v8.6a2 2 0 0 1-1.5 1.9L13 16" }, { r: "lift", a: -6, x: 0.3, y: -0.5, o: [13, 10] }],
    ["path", { d: "M4 7.5a1.5 1.5 0 0 1 2-1.4l5.5 1.7a2 2 0 0 1 1.5 1.9V21a1 1 0 0 1-1.4.9L5.5 20A2 2 0 0 1 4 18z" }, { r: "press", a: 0.05, o: [8, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M18.13 3.5L18.75 3.5L19 3.75L19 12.63L18.88 13L18.38 13.38L14 14.63L14 9L13.63 8.13L12.38 7L9.13 6Z" }, { r: "lift", a: -6, x: 0.3, y: -0.5, o: [13, 10] }],
    [
      "path",
      {
        d: "M5.5 7L8.88 8.13L9.25 8.13L10.88 8.75L11.25 8.75L12 9.5L12 20.88L10.75 20.63L10.38 20.38L10 20.38L9.13 20L8.75 20L8.38 19.75L8 19.75L6.38 19.13L5.63 19L5.13 18.5L5 18.13L5 7.38Z",
      },
      { r: "press", a: 0.05, o: [8, 21] },
    ],
    ["path", { d: "M7 5.5l11-3a1.5 1.5 0 0 1 2 1.4v8.6a2 2 0 0 1-1.5 1.9L13 16", fill: "none" }, { r: "lift", a: -6, x: 0.3, y: -0.5, o: [13, 10] }],
    ["path", { d: "M4 7.5a1.5 1.5 0 0 1 2-1.4l5.5 1.7a2 2 0 0 1 1.5 1.9V21a1 1 0 0 1-1.4.9L5.5 20A2 2 0 0 1 4 18z", fill: "none" }, { r: "press", a: 0.05, o: [8, 21] }],
    ["path", { d: "M6.69 6.31L11.81 7.91L12.35 8.26L12.75 8.77L12.93 9.22L13 9.7L13 15.84" }, { r: "press", a: 0.05, o: [8, 21] }, "cut"],
  ],
});
