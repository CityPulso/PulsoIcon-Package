import { icon } from "../icon.js";

// Adapted from Tabler Icons "file-shredder" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FileShredder = icon("FileShredder", "file-shredder", {
  nodes: [
    ["path", { d: "M14 3v4a1 1 0 0 0 1 1h4" }],
    ["path", { d: "M5 12v-7a2 2 0 0 1 2 -2h7l5 5v4" }],
    ["path", { d: "M3 12l18 0" }, { r: "growX", o: [12, 12] }],
    ["path", { d: "M6 16l0 2" }, { r: "grow", d: 0.15, o: [6, 16] }],
    ["path", { d: "M10 16l0 6" }, { r: "grow", d: 0.23, o: [10, 16] }],
    ["path", { d: "M14 16l0 2" }, { r: "grow", d: 0.31, o: [14, 16] }],
    ["path", { d: "M18 16l0 4" }, { r: "grow", d: 0.39, o: [18, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.88 4L13 4L13 7.5L13.38 8.25L13.75 8.63L14.5 9L18 9L18 11L6 11L6 4.88L6.13 4.5L6.5 4.13Z" }],
    ["path", { d: "M14 3v4a1 1 0 0 0 1 1h4", fill: "none" }],
    ["path", { d: "M14 3.75L14 4.75" }, undefined, "cut"],
    ["path", { d: "M17.25 8L18.25 8" }, undefined, "cut"],
    ["path", { d: "M5 12v-7a2 2 0 0 1 2 -2h7l5 5v4", fill: "none" }],
    ["path", { d: "M3 12l18 0", fill: "none" }, { r: "growX", o: [12, 12] }],
    ["path", { d: "M6 16l0 2", fill: "none" }, { r: "grow", d: 0.15, o: [6, 16] }],
    ["path", { d: "M10 16l0 6", fill: "none" }, { r: "grow", d: 0.23, o: [10, 16] }],
    ["path", { d: "M14 16l0 2", fill: "none" }, { r: "grow", d: 0.31, o: [14, 16] }],
    ["path", { d: "M18 16l0 4", fill: "none" }, { r: "grow", d: 0.39, o: [18, 16] }],
  ],
});
