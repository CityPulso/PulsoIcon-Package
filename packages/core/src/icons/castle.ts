import { icon } from "../icon.js";

export const Castle = icon("Castle", "castle", {
  nodes: [
    ["path", { d: "M10 5V3" }, { r: "grow", d: 0.1, o: [10, 4] }],
    ["path", { d: "M14 5V3" }, { r: "grow", d: 0.15, o: [14, 4] }],
    ["path", { d: "M15 21v-3a3 3 0 0 0-6 0v3" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M18 3v8" }, { r: "grow", d: 0.2, o: [18, 7] }],
    ["path", { d: "M18 5H6" }, { r: "fade", d: 0.2, o: [12, 8] }],
    ["path", { d: "M22 11H2" }, { r: "fade", d: 0.2, o: [12, 8] }],
    ["path", { d: "M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M6 3v8" }, { r: "grow", d: 0.25, o: [6, 7] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7 6L17 6L17 10L7 10Z" }, { r: "fade", d: 0.2, o: [12, 8] }],
    [
      "path",
      {
        d: "M3 12L21 12L21 19.13L20.88 19.5L20.5 19.88L20.13 20L16 20L16 17.5L15.88 17.38L15.75 16.5L15.25 15.63L14.38 14.75L13.5 14.25L12.63 14.13L12.5 14L11.5 14L10 14.5L8.5 16L8 17.5L8 20L3.88 20L3.5 19.88L3.13 19.5L3 19.13Z",
      },
      { r: "press", a: 0.04, o: [12, 21] },
    ],
    ["path", { d: "M12 16L13.13 16.38L13.63 16.88L14 18L14 20L10 20L10 18L10.13 17.88L10.13 17.38L10.38 16.88L10.88 16.38Z" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M10 5V3", fill: "none" }, { r: "grow", d: 0.1, o: [10, 4] }],
    ["path", { d: "M14 5V3", fill: "none" }, { r: "grow", d: 0.15, o: [14, 4] }],
    ["path", { d: "M15 21v-3a3 3 0 0 0-6 0v3" }, { r: "press", a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M18 3v8", fill: "none" }, { r: "grow", d: 0.2, o: [18, 7] }],
    ["path", { d: "M18 5H6", fill: "none" }, { r: "fade", d: 0.2, o: [12, 8] }],
    ["path", { d: "M22 11H2", fill: "none" }, { r: "fade", d: 0.2, o: [12, 8] }],
    ["path", { d: "M18 11L6 11" }, { r: "fade", d: 0.2, o: [12, 8] }, "cut"],
    ["path", { d: "M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9", fill: "none" }, { r: "press", a: 0.04, o: [12, 21] }],
    ["path", { d: "M6 3v8", fill: "none" }, { r: "grow", d: 0.25, o: [6, 7] }],
  ],
});
