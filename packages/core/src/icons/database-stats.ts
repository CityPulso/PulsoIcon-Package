import { icon } from "../icon.js";

// Adapted from Iconoir "database-stats" (MIT, Copyright (c) 2021 Luca Burgio).
export const DatabaseStats = icon("DatabaseStats", "database-stats", {
  nodes: [
    ["path", { d: "M4 6V12C4 12 4 15 11 15C18 15 18 12 18 12V6" }],
    ["path", { d: "M11 3C18 3 18 6 18 6C18 6 18 9 11 9C4 9 4 6 4 6C4 6 4 3 11 3Z" }],
    ["path", { d: "M11 21C4 21 4 18 4 18V12" }],
    ["path", { d: "M15 21V19" }, { r: "grow", d: 0, o: [15, 21] }],
    ["path", { d: "M18 21V17" }, { r: "grow", d: 0.1, o: [18, 21] }],
    ["path", { d: "M21 21V15" }, { r: "grow", d: 0.2, o: [21, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M10.13 4L13.25 4.13L13.38 4.25L14 4.25L14.13 4.38L15 4.5L16.5 5.25L17 6L16.63 6.63L16.13 7L15 7.5L14.63 7.5L14 7.75L13.38 7.75L13.25 7.88L10.13 8L10 7.88L8.75 7.88L8.63 7.75L8 7.75L7.88 7.63L7 7.5L5.88 7L5.38 6.63L5 6L5.38 5.38L5.88 5L7 4.5L7.38 4.5L8 4.25L8.63 4.25L8.75 4.13L10 4.13Z",
      },
    ],
    [
      "path",
      {
        d: "M5 8.75L6.13 9.38L6.88 9.63L8.13 9.75L8.25 9.88L9.5 9.88L9.63 10L12.38 10L12.5 9.88L14.5 9.75L15.88 9.38L17 8.75L17 12L16.63 12.63L16.13 13L15 13.5L14.63 13.5L14 13.75L13.38 13.75L13.25 13.88L10.13 14L10 13.88L8.75 13.88L8.63 13.75L8 13.75L7.88 13.63L7 13.5L5.5 12.75L5 12Z",
      },
    ],
    ["path", { d: "M4 6V12C4 12 4 15 11 15C18 15 18 12 18 12V6", fill: "none" }],
    ["path", { d: "M4.54 13.13L4.88 13.5" }, undefined, "cut"],
    ["path", { d: "M11 3C18 3 18 6 18 6C18 6 18 9 11 9C4 9 4 6 4 6C4 6 4 3 11 3Z", fill: "none" }],
    ["path", { d: "M17.46 7.13L17.13 7.5L16.29 8.05L15.05 8.53L13.31 8.87L11 9L8.69 8.87L6.95 8.53L5.71 8.05L4.88 7.5L4.54 7.13" }, undefined, "cut"],
    ["path", { d: "M11 21C4 21 4 18 4 18V12", fill: "none" }],
    ["path", { d: "M15 21V19", fill: "none" }, { r: "grow", d: 0, o: [15, 21] }],
    ["path", { d: "M18 21V17", fill: "none" }, { r: "grow", d: 0.1, o: [18, 21] }],
    ["path", { d: "M21 21V15", fill: "none" }, { r: "grow", d: 0.2, o: [21, 21] }],
  ],
});
