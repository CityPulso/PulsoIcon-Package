import { icon } from "../icon.js";

// Adapted from Tabler Icons "subtitles-ai" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SubtitlesAi = icon("SubtitlesAi", "subtitles-ai", {
  nodes: [
    ["path", { d: "M11.5 19h-5.5a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v4" }],
    ["path", { d: "M7 15h5" }, { r: "growX", o: [7, 15] }],
    ["path", { d: "M17 12h-3" }, { r: "growX", d: 0.15, o: [14, 12] }],
    ["path", { d: "M11 12h-1" }, { r: "growX", d: 0.1, o: [10, 12] }],
    ["path", { d: "M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5" }, { r: "twinkle", d: 0.2, o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.63 6L18.38 6L18.75 6.25L19 6.25L19.5 6.63L20 7.63L20 12.25L20.13 12.38L17.88 12.38L18 12.25L18 11.75L17.25 11L13.75 11L13 11.75L13 12.25L13.38 12.75L12.88 13.13L11.88 12.38L12 12.25L12 11.75L11.5 11.13L11.25 11L9.75 11L9 11.75L9.13 12.5L9.75 13L11.38 13L12.5 13.63L12.63 13.75L12.5 14.13L12.25 14L6.75 14L6.13 14.5L6 15.25L6.75 16L12.25 16L12.38 15.88L12.38 18.63L11.75 18L5.63 18L5.25 17.75L5 17.75L4.5 17.38L4 16.38L4 7.63L4.5 6.63Z",
      },
    ],
    ["path", { d: "M11.5 19h-5.5a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v4", fill: "none" }],
    ["path", { d: "M7 15h5" }, { r: "growX", o: [7, 15] }, "cut"],
    ["path", { d: "M17 12h-3" }, { r: "growX", d: 0.15, o: [14, 12] }, "cut"],
    ["path", { d: "M11 12h-1" }, { r: "growX", d: 0.1, o: [10, 12] }, "cut"],
    ["path", { d: "M19 22.5a4.75 4.75 0 0 1 3.5 -3.5a4.75 4.75 0 0 1 -3.5 -3.5a4.75 4.75 0 0 1 -3.5 3.5a4.75 4.75 0 0 1 3.5 3.5" }, { r: "twinkle", d: 0.2, o: [19, 19] }],
  ],
});
