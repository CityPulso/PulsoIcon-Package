import { icon } from "../icon.js";

// Adapted from Tabler Icons "wall-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const WallOff = icon("WallOff", "wall-off", {
  nodes: [
    ["path", { d: "M8 4h10a2 2 0 0 1 2 2v10m-.589 3.417c-.361 .36 -.86 .583 -1.411 .583h-12a2 2 0 0 1 -2 -2v-12c0 -.55 .222 -1.047 .58 -1.409" }],
    ["path", { d: "M4 8h4m4 0h8" }, { r: "growX", o: [4, 8] }],
    ["path", { d: "M20 12h-4m-4 0h-8" }, { r: "growX", d: 0.08, o: [4, 12] }],
    ["path", { d: "M4 16h12" }, { r: "growX", d: 0.16, o: [4, 16] }],
    ["path", { d: "M9 4v1" }],
    ["path", { d: "M14 8v2" }],
    ["path", { d: "M8 12v4" }],
    ["path", { d: "M11 16v4" }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 9L7.63 9L9.63 11L5 11Z" }, { r: "growX", d: 0.08, o: [4, 12] }],
    ["path", { d: "M5 13L7 13L7 15L5 15Z" }],
    ["path", { d: "M9 13L11.63 13L13.63 15L9 15Z" }, { r: "growX", d: 0.16, o: [4, 16] }],
    ["path", { d: "M5 17L10 17L10 19L5.88 19L5.5 18.88L5.13 18.5L5 18.13Z" }],
    ["path", { d: "M12 17L15.63 17L17.63 19L12 19Z" }],
    ["path", { d: "M8 4h10a2 2 0 0 1 2 2v10m-.589 3.417c-.361 .36 -.86 .583 -1.411 .583h-12a2 2 0 0 1 -2 -2v-12c0 -.55 .222 -1.047 .58 -1.409", fill: "none" }],
    ["path", { d: "M4 8h4m4 0h8", fill: "none" }, { r: "growX", o: [4, 8] }],
    ["path", { d: "M6.25 8L7.25 8" }, { r: "growX", o: [4, 8] }, "cut"],
    ["path", { d: "M20 12h-4m-4 0h-8", fill: "none" }, { r: "growX", d: 0.08, o: [4, 12] }],
    ["path", { d: "M11.25 12L4.5 12" }, { r: "growX", d: 0.08, o: [4, 12] }, "cut"],
    ["path", { d: "M4 16h12", fill: "none" }, { r: "growX", d: 0.16, o: [4, 16] }],
    ["path", { d: "M4.5 16L15.25 16" }, { r: "growX", d: 0.16, o: [4, 16] }, "cut"],
    ["path", { d: "M9 4v1", fill: "none" }],
    ["path", { d: "M14 8v2", fill: "none" }],
    ["path", { d: "M8 12v4" }, undefined, "cut"],
    ["path", { d: "M11 16v4" }, undefined, "line"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
