import { icon } from "../icon.js";

// Adapted from Iconoir "heavy-rain" (MIT, Copyright (c) 2021 Luca Burgio).
export const HeavyRain = icon("HeavyRain", "heavy-rain", {
  nodes: [
    ["path", { d: "M8 13V20" }, { r: "drop", a: 4 }],
    ["path", { d: "M16 13V20" }, { r: "drop", d: 0.2, a: 4 }],
    ["path", { d: "M12 15V22" }, { r: "drop", d: 0.1, a: 4 }],
    [
      "path",
      { d: "M20 17.6073C21.4937 17.0221 23 15.6889 23 13C23 9 19.6667 8 18 8C18 6 18 2 12 2C6 2 6 6 6 8C4.33333 8 1 9 1 13C1 15.6889 2.50628 17.0221 4 17.6073" },
      { r: "float", a: 1 },
    ],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.63 3L13.75 3.13L14.88 3.5L15.75 4L16.38 4.75L16.75 5.63L16.88 6.88L17 7L17 8.25L17.13 8.5L17.75 9L19 9.13L20.25 9.63L21.5 10.88L21.88 11.75L21.88 12.63L22 12.75L22 13.63L21.88 13.75L21.75 14.63L21.38 15.38L20.5 16.25L19.63 16.63L19.13 17.25L19.13 12L19 11.88L19 11.38L18.75 10.88L18.13 10.25L17 9.88L7 9.88L6.88 10L6.38 10L5.88 10.25L5.25 10.88L5 11.38L5 11.88L4.88 12L4.88 17.25L4.38 16.63L3.5 16.25L2.63 15.38L2.25 14.63L2.25 14.25L2 13.63L2.13 11.75L2.5 10.88L3.75 9.63L5 9.13L6.25 9L6.88 8.5L7 8.25L7 7L7.13 6.88L7.25 5.63L7.63 4.75L8.25 4L9.13 3.5L10.25 3.13L11.5 3.13Z",
      },
      { r: "float", a: 1 },
    ],
    [
      "path",
      { d: "M20 17.6073C21.4937 17.0221 23 15.6889 23 13C23 9 19.6667 8 18 8C18 6 18 2 12 2C6 2 6 6 6 8C4.33333 8 1 9 1 13C1 15.6889 2.50628 17.0221 4 17.6073", fill: "none" },
      { r: "float", a: 1 },
    ],
    ["path", { d: "M8 13V20", fill: "none" }, { r: "drop", a: 4 }],
    ["path", { d: "M16 13V20", fill: "none" }, { r: "drop", d: 0.2, a: 4 }],
    ["path", { d: "M12 15V22", fill: "none" }, { r: "drop", d: 0.1, a: 4 }],
  ],
});
