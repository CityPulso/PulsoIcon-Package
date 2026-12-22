import { icon } from "../icon.js";

// Adapted from Tabler Icons "eraser-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const EraserOff = icon("EraserOff", "eraser-off", {
  nodes: [
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
    [
      "path",
      { d: "M19 20h-10.5l-4.21 -4.3a1 1 0 0 1 0 -1.41l5 -4.993m2.009 -2.01l3 -3a1 1 0 0 1 1.41 0l5 5a1 1 0 0 1 0 1.41c-1.417 1.431 -2.406 2.432 -2.97 3m-2.02 2.043l-4.211 4.256" },
      { r: "shake", d: 0, a: 1 },
    ],
    ["path", { d: "M18 13.3l-6.3 -6.3" }, { r: "shake", d: 0, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M15 5L20 10L18.13 11.88L13.13 7Z" }, { r: "shake", d: 0, a: 1 }],
    ["path", { d: "M9.25 10.75L14.25 15.63L13.75 16.38L11.13 19L9 19L5 15Z" }, { r: "shake", d: 0, a: 1 }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
    [
      "path",
      {
        d: "M19 20h-10.5l-4.21 -4.3a1 1 0 0 1 0 -1.41l5 -4.993m2.009 -2.01l3 -3a1 1 0 0 1 1.41 0l5 5a1 1 0 0 1 0 1.41c-1.417 1.431 -2.406 2.432 -2.97 3m-2.02 2.043l-4.211 4.256",
        fill: "none",
      },
      { r: "shake", d: 0, a: 1 },
    ],
    ["path", { d: "M12.39 19.11L12.03 19.46" }, { r: "shake", d: 0, a: 1 }, "cut"],
    ["path", { d: "M18 13.3l-6.3 -6.3", fill: "none" }, { r: "shake", d: 0, a: 1 }],
  ],
});
