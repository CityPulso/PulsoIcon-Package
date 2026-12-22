import { icon } from "../icon.js";

// Drawn after Phosphor Icons "nuclear-plant" (MIT, Copyright (c) 2023 Phosphor Icons).

export const NuclearPlant = icon("NuclearPlant", "nuclear-plant", {
  nodes: [
    ["path", { d: "M8 8h6" }, { r: "press", a: 0.04, o: [11, 20] }],
    ["path", { d: "M8 8c0 5-1.5 8.5-4 12" }, { r: "press", a: 0.04, o: [11, 20] }],
    ["path", { d: "M14 8c0 5 1.5 8.5 4 12" }, { r: "press", a: 0.04, o: [11, 20] }],
    ["path", { d: "M2 20h20" }, { r: "press", a: 0.04, o: [11, 20] }],
    ["path", { d: "M8.5 6c0-1.5 2-1.5 2-3" }, { r: "float", d: 0.1, a: 1.5, o: [9.5, 4.5] }],
    ["path", { d: "M13 6c0-1.5 2-1.5 2-3" }, { r: "float", d: 0.25, a: 1.5, o: [14, 4.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9 9L13 9L13.25 11.88L13.38 12L13.5 13.13L13.88 14L13.88 14.38L14.5 16L15 16.88L15 17.13L16.13 19L5.88 19L6.88 17.38L7.5 15.75L8 14.88L8 14.5L8.5 13.13L8.5 12.63L8.75 11.88Z",
      },
      { r: "press", a: 0.04, o: [11, 20] },
    ],
    ["path", { d: "M8 8h6", fill: "none" }, { r: "press", a: 0.04, o: [11, 20] }],
    ["path", { d: "M8 8c0 5-1.5 8.5-4 12", fill: "none" }, { r: "press", a: 0.04, o: [11, 20] }],
    ["path", { d: "M14 8c0 5 1.5 8.5 4 12", fill: "none" }, { r: "press", a: 0.04, o: [11, 20] }],
    ["path", { d: "M2 20h20", fill: "none" }, { r: "press", a: 0.04, o: [11, 20] }],
    ["path", { d: "M8.5 6c0-1.5 2-1.5 2-3", fill: "none" }, { r: "float", d: 0.1, a: 1.5, o: [9.5, 4.5] }],
    ["path", { d: "M13 6c0-1.5 2-1.5 2-3", fill: "none" }, { r: "float", d: 0.25, a: 1.5, o: [14, 4.5] }],
  ],
});
