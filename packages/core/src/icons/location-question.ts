import { icon } from "../icon.js";

// Adapted from Tabler Icons "location-question" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LocationQuestion = icon("LocationQuestion", "location-question", {
  nodes: [
    ["path", { d: "M14.5 21a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-2.967 8.215" }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.4, o: [19, 22] }],
    ["path", { d: "M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" }, { r: "draw", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M19 4.75L19.25 4.75L19.25 5L18.63 6.38L18.38 7.38L18.13 7.75L17.75 9.13L17.5 9.5L17 11L17 11.5L17.38 12L15.88 12L15.38 12.25L14.75 12.88L14.5 13.38L14.5 14L14.38 14.13L14.38 20L14.13 20L10.88 13.5L9.88 12.75L9.13 12.5L8.88 12.25L8.13 12L7.88 11.75L7.13 11.5L6.88 11.25L6.13 11L5.38 10.5L5.13 10.5L4.5 10.13L4.5 10L5.88 9.63L6.25 9.38L7.63 9L8.25 8.63L9.25 8.38L9.63 8.13L16.63 5.75L17.25 5.38L18.25 5.13Z",
      },
    ],
    ["path", { d: "M14.5 21a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-2.967 8.215", fill: "none" }],
    ["path", { d: "M19 22v.01", fill: "none" }, { r: "pop", d: 0.4, o: [19, 22] }],
    ["path", { d: "M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483", fill: "none" }, { r: "draw", d: 0.1 }],
  ],
});
