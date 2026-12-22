import { icon } from "../icon.js";

// Adapted from Tabler Icons "location-minus" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LocationMinus = icon("LocationMinus", "location-minus", {
  nodes: [
    ["path", { d: "M12 18l-2 -4l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-4.347 12.038" }],
    ["path", { d: "M16 19h6" }, { r: "growX", d: 0.15, o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M19 4.75L19.25 4.75L19.13 5.38L18.88 5.75L18.63 6.75L18.25 7.38L17.88 8.75L17.63 9.13L17.25 10.5L17 10.88L16.63 12.25L16.38 12.63L16 14L15.63 14.75L15.75 15.5L16.25 15.88L15 15.88L13.88 16.25L13.25 16.88L13 17.38L13 17.88L13 17.63L12.5 16.88L12.5 16.63L12 15.88L12 15.63L11.5 14.88L11.25 14.13L10.5 13.13L4.5 10.13L4.5 10L5.88 9.63L6.25 9.38L7.63 9L8.25 8.63L9.25 8.38L9.63 8.13L16.63 5.75L17.25 5.38L18.25 5.13Z",
      },
    ],
    ["path", { d: "M12 18l-2 -4l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-4.347 12.038", fill: "none" }],
    ["path", { d: "M16 19h6", fill: "none" }, { r: "growX", d: 0.15, o: [19, 19] }],
  ],
});
