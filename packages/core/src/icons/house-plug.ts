import { icon } from "../icon.js";

export const HousePlug = icon("HousePlug", "house-plug", {
  nodes: [
    ["path", { d: "M10 12V8.964" }, { r: "bounce", d: 0.1, y: 1, a: 1.5, o: [12, 12.982] }],
    ["path", { d: "M14 12V8.964" }, { r: "bounce", d: 0.1, y: 1, a: 1.5, o: [12, 12.982] }],
    ["path", { d: "M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z" }, { r: "bounce", d: 0.1, y: 1, a: 1.5, o: [12, 12.982] }],
    [
      "path",
      { d: "M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2" },
      { r: "press", a: 0.04, o: [12, 21] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 13L15 13L15 15.13L14.88 15.5L14.5 15.88L14.13 16L9.88 16L9.5 15.88L9.13 15.5L9 15.13Z" }, { r: "bounce", d: 0.1, y: 1, a: 1.5, o: [12, 12.982] }],
    ["path", { d: "M10 12V8.964" }, { r: "bounce", d: 0.1, y: 1, a: 1.5, o: [12, 12.982] }, "line"],
    ["path", { d: "M14 12V8.964" }, { r: "bounce", d: 0.1, y: 1, a: 1.5, o: [12, 12.982] }, "line"],
    ["path", { d: "M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z", fill: "none" }, { r: "bounce", d: 0.1, y: 1, a: 1.5, o: [12, 12.982] }],
    [
      "path",
      { d: "M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2" },
      { r: "press", a: 0.04, o: [12, 21] },
      "line",
    ],
  ],
});
