import { icon } from "../icon.js";

export const FileHeadphone = icon("FileHeadphone", "file-headphone", {
  nodes: [
    ["path", { d: "M4 6.835V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-.343" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 0 1-4 0v-1a2 2 0 0 1 4 0" }, { r: "bounce", d: 0.1, y: -1, a: 1.5, o: [8, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M15 3.38L18.63 7L15 7Z" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M4 18L4.63 18.25L5 19L5 20L4.88 20.38L4.63 20.75L4 21L3.38 20.75L3 20L3 19L3.13 18.63L3.38 18.25Z" }, { r: "bounce", d: 0.1, y: -1, a: 1.5, o: [8, 16] }],
    [
      "path",
      { d: "M12 18L12.63 18.25L13 19L13 20L12.88 20.38L12.63 20.75L12 21L11.38 20.75L11 20L11 19L11.13 18.63L11.38 18.25Z" },
      { r: "bounce", d: 0.1, y: -1, a: 1.5, o: [8, 16] },
    ],
    ["path", { d: "M4 6.835V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-.343", fill: "none" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", fill: "none" }, { r: "press", a: 0.04, o: [12, 22] }],
    ["path", { d: "M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 0 1-4 0v-1a2 2 0 0 1 4 0", fill: "none" }, { r: "bounce", d: 0.1, y: -1, a: 1.5, o: [8, 16] }],
    ["path", { d: "M2.48 17.75L2.59 17.59L2.91 17.37" }, { r: "bounce", d: 0.1, y: -1, a: 1.5, o: [8, 16] }, "cut"],
    ["path", { d: "M13.09 17.37L13.41 17.59L13.52 17.75" }, { r: "bounce", d: 0.1, y: -1, a: 1.5, o: [8, 16] }, "cut"],
  ],
});
