import { icon } from "../icon.js";

// Adapted from Iconoir "database-script" (MIT, Copyright (c) 2021 Luca Burgio).
export const DatabaseScript = icon("DatabaseScript", "database-script", {
  nodes: [
    ["path", { d: "M22 14V6C22 4.34315 20.6569 3 19 3H9C7.34315 3 6 4.34315 6 6V13" }],
    [
      "path",
      { d: "M12 21H6C3.79086 21 2 19.2091 2 17C2 14.7909 3.79086 13 6 13H17H18C15.7909 13 14 14.7909 14 17C14 19.2091 15.7909 21 18 21C20.2091 21 22 19.2091 22 17V14" },
      { r: "draw", o: [10, 17] },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8.63 4L19.38 4L20.5 4.63L21 5.63L21 17.38L20.5 18.63L20 19.25L18.88 19.88L18.5 19.88L18.38 20L17.13 19.88L15.75 19L15.13 17.88L15.13 17.5L15 17.38L15.13 16.13L15.75 15L17.13 14.13L18.25 14L18.88 13.5L19 12.75L18.5 12.13L18.25 12L7 12L7 5.63L7.5 4.63Z",
      },
      { r: "draw", o: [10, 17] },
    ],
    ["path", { d: "M22 14V6C22 4.34315 20.6569 3 19 3H9C7.34315 3 6 4.34315 6 6V13", fill: "none" }],
    [
      "path",
      {
        d: "M12 21H6C3.79086 21 2 19.2091 2 17C2 14.7909 3.79086 13 6 13H17H18C15.7909 13 14 14.7909 14 17C14 19.2091 15.7909 21 18 21C20.2091 21 22 19.2091 22 17V14",
        fill: "none",
      },
      { r: "draw", o: [10, 17] },
    ],
    ["path", { d: "M14.75 13L18 13L17.19 13.08L16.44 13.31L15.47 13.93" }, { r: "draw", o: [10, 17] }, "cut"],
  ],
});
