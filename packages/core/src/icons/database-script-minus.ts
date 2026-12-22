import { icon } from "../icon.js";

// Adapted from Iconoir "database-script-minus" (MIT, Copyright (c) 2021 Luca Burgio).
export const DatabaseScriptMinus = icon("DatabaseScriptMinus", "database-script-minus", {
  nodes: [
    ["path", { d: "M22 14V8.5M6 13V6C6 4.34315 7.34315 3 9 3H14" }],
    ["path", { d: "M18 4L22 4" }, { r: "pop", o: [20, 4] }],
    ["path", { d: "M12 21H6C3.79086 21 2 19.2091 2 17C2 14.7909 3.79086 13 6 13H17H18C15.7909 13 14 14.7909 14 17C14 19.2091 15.7909 21 18 21C20.2091 21 22 19.2091 22 17V14" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M14.88 3.38L14.88 5L15 5.13L15 5.63L15.25 6.13L15.88 6.75L17 7.13L21.88 7.13L21.88 7.5L21.5 7.63L21 8.25L21 17.38L20.88 17.5L20.88 17.88L20 19.25L18.88 19.88L18.5 19.88L18.38 20L17.13 19.88L16 19.25L15.13 17.88L15 16.63L15.5 15.38L16 14.75L17.13 14.13L18.25 14L18.88 13.5L19 12.75L18.5 12.13L18.25 12L7 12L7 5.63L7.5 4.63L8.63 4L14.25 4Z",
      },
    ],
    ["path", { d: "M22 14V8.5M6 13V6C6 4.34315 7.34315 3 9 3H14", fill: "none" }],
    [
      "path",
      {
        d: "M12 21H6C3.79086 21 2 19.2091 2 17C2 14.7909 3.79086 13 6 13H17H18C15.7909 13 14 14.7909 14 17C14 19.2091 15.7909 21 18 21C20.2091 21 22 19.2091 22 17V14",
        fill: "none",
      },
    ],
    ["path", { d: "M14.75 13L18 13L17.19 13.08L16.44 13.31L15.47 13.93" }, undefined, "cut"],
    ["path", { d: "M18 4L22 4", fill: "none" }, { r: "pop", o: [20, 4] }],
  ],
});
