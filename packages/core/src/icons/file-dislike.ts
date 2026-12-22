import { icon } from "../icon.js";

// Adapted from Tabler Icons "file-dislike" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FileDislike = icon("FileDislike", "file-dislike", {
  nodes: [
    ["path", { d: "M3 15a1 1 0 0 1 1 -1h1a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1l0 -3" }, { r: "slide", y: 1, a: 1.5 }],
    [
      "path",
      {
        d: "M6 15a1 1 0 0 1 1 -1h3.756a1 1 0 0 1 .958 .713l1.2 3c.09 .303 .133 .63 -.056 .884c-.188 .254 -.542 .403 -.858 .403h-2v2.467a1.1 1.1 0 0 1 -2.015 .61l-1.985 -3.077v-4",
      },
      { r: "slide", y: 1, a: 1.5 },
    ],
    ["path", { d: "M14 3v4a1 1 0 0 0 1 1h4" }],
    ["path", { d: "M5 11v-6a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-2.5" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.88 4L13 4L13 7.5L13.38 8.25L13.75 8.63L14.5 9L18 9L18 19.13L17.88 19.5L17.5 19.88L17.13 20L16 20L16 12.38L15.75 11.88L15.13 11.25L14.63 11L14 11L13.88 10.88L6 10.88L6 4.88L6.13 4.5L6.5 4.13Z",
      },
    ],
    ["path", { d: "M14 3v4a1 1 0 0 0 1 1h4", fill: "none" }],
    ["path", { d: "M5 11v-6a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-2.5", fill: "none" }],
    ["path", { d: "M3 15a1 1 0 0 1 1 -1h1a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1l0 -3" }, { r: "slide", y: 1, a: 1.5 }],
    [
      "path",
      {
        d: "M6 15a1 1 0 0 1 1 -1h3.756a1 1 0 0 1 .958 .713l1.2 3c.09 .303 .133 .63 -.056 .884c-.188 .254 -.542 .403 -.858 .403h-2v2.467a1.1 1.1 0 0 1 -2.015 .61l-1.985 -3.077v-4",
      },
      { r: "slide", y: 1, a: 1.5 },
    ],
  ],
});
