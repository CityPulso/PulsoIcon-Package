import { icon } from "../icon.js";

// Adapted from Tabler Icons "location-exclamation" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LocationExclamation = icon("LocationExclamation", "location-exclamation", {
  nodes: [
    ["path", { d: "M15.024 19.55l-.524 1.45a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-3.317 9.186" }],
    ["path", { d: "M19 16v3" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.35, o: [19, 22] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M19 4.75L19.25 4.75L19.25 5L19 5.38L17.5 9.88L17.13 10.5L16.88 11.5L16.63 11.88L16.63 12.38L17.25 13.13L16.88 13.25L16.25 13.88L16 14.38L16 14.88L15.88 15L15.88 19.13L15.5 18.63L14.75 18.5L14.13 19L14 19.5L13.88 19.5L10.88 13.5L9.88 12.75L9.13 12.5L8.88 12.25L8.13 12L7.88 11.75L7.13 11.5L6.88 11.25L6.13 11L5.38 10.5L5.13 10.5L4.5 10.13L4.5 10L5.88 9.63L6.25 9.38L7.63 9L8.25 8.63L9.25 8.38L9.63 8.13L16.63 5.75L17.25 5.38L18.25 5.13Z",
      },
    ],
    ["path", { d: "M15.024 19.55l-.524 1.45a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-3.317 9.186", fill: "none" }],
    ["path", { d: "M19 16v3", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 22v.01", fill: "none" }, { r: "pop", d: 0.35, o: [19, 22] }],
  ],
});
