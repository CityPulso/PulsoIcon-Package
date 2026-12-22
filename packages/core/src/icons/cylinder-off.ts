import { icon } from "../icon.js";

// Adapted from Tabler Icons "cylinder-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CylinderOff = icon("CylinderOff", "cylinder-off", {
  nodes: [
    [
      "path",
      {
        d: "M5.23 5.233c-.15 .245 -.23 .502 -.23 .767c0 1.131 1.461 2.117 3.62 2.628m4.357 .343c3.404 -.204 6.023 -1.456 6.023 -2.971c0 -1.657 -3.134 -3 -7 -3c-1.645 0 -3.158 .243 -4.353 .65",
      },
      { r: "jelly", o: [12, 21] },
    ],
    ["path", { d: "M5 6v12c0 1.657 3.134 3 7 3c3.245 0 5.974 -.946 6.767 -2.23m.233 -3.77v-9" }, { r: "jelly", o: [12, 21] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6 8.75L7 9.25L8.25 9.63L17.38 18.75L16.5 19.25L14.75 19.75L13.13 19.88L13 20L10.88 20L10.75 19.88L10 19.88L9.88 19.75L9.25 19.75L9.13 19.63L8.25 19.5L7.5 19.25L6.25 18.5L6 18Z",
      },
      { r: "jelly", o: [12, 21] },
    ],
    [
      "path",
      {
        d: "M5.23 5.233c-.15 .245 -.23 .502 -.23 .767c0 1.131 1.461 2.117 3.62 2.628m4.357 .343c3.404 -.204 6.023 -1.456 6.023 -2.971c0 -1.657 -3.134 -3 -7 -3c-1.645 0 -3.158 .243 -4.353 .65",
      },
      { r: "jelly", o: [12, 21] },
      "line",
    ],
    ["path", { d: "M5 6v12c0 1.657 3.134 3 7 3c3.245 0 5.974 -.946 6.767 -2.23m.233 -3.77v-9", fill: "none" }, { r: "jelly", o: [12, 21] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});
