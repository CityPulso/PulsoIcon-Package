import { icon } from "../icon.js";

// Adapted from Tabler Icons "wallpaper-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const WallpaperOff = icon("WallpaperOff", "wallpaper-off", {
  nodes: [
    ["path", { d: "M10 6h8a2 2 0 0 1 2 2v8m-.58 3.409a2 2 0 0 1 -1.42 .591h-12" }, { r: "press", o: [12, 12] }],
    ["path", { d: "M4 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "roll", a: 0.5, o: [6, 18] }],
    ["path", { d: "M8 18v-10m-3.427 -3.402c-.353 .362 -.573 .856 -.573 1.402v12" }, { r: "press", o: [12, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 6.38L7 8.38L7 15.13L6.63 15.13L6.5 15L5 15.13Z" }, { r: "press", o: [12, 12] }],
    ["path", { d: "M9 10.38L17.63 19L8.88 19L8.88 18.63L9 18.5Z" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M10 6h8a2 2 0 0 1 2 2v8m-.58 3.409a2 2 0 0 1 -1.42 .591h-12", fill: "none" }, { r: "press", o: [12, 12] }],
    ["path", { d: "M4 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "roll", a: 0.5, o: [6, 18] }],
    ["path", { d: "M8 18v-10m-3.427 -3.402c-.353 .362 -.573 .856 -.573 1.402v12", fill: "none" }, { r: "press", o: [12, 12] }],
    ["path", { d: "M8 16.5L8 8.75" }, { r: "press", o: [12, 12] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
