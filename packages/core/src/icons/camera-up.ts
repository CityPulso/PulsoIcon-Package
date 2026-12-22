import { icon } from "../icon.js";

// Adapted from Tabler Icons "camera-up" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CameraUp = icon("CameraUp", "camera-up", {
  nodes: [
    ["path", { d: "M12 20h-7a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v3.5" }],
    ["path", { d: "M12 16a3 3 0 1 0 0 -6a3 3 0 0 0 0 6" }],
    ["path", { d: "M19 22v-6" }, { r: "slide", x: 0, y: -1, a: 1.5, o: [19, 19] }],
    ["path", { d: "M22 19l-3 -3l-3 3" }, { r: "slide", x: 0, y: -1, a: 1.5, o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M9 5L15 5L15.13 6L15.63 6.88L16.13 7.38L17.38 8L19.13 8L19.5 8.13L19.88 8.5L20 8.88L20 12.75L20.13 12.88L16 12.88L15.88 11.88L15.25 10.63L14 9.5L12.5 9L11.5 9L11.38 9.13L10.5 9.25L9.63 9.75L8.5 11L8 12.5L8 13.5L8.5 15L9.63 16.25L10.5 16.75L11.38 16.88L11.5 17L12.5 17L12.88 16.88L12.88 19.63L12.25 19L4.88 19L4.5 18.88L4.13 18.5L4 18.13L4 8.88L4.13 8.5L4.5 8.13L4.88 8L6.63 8L7.88 7.38L8.38 6.88L8.88 6Z",
      },
    ],
    ["path", { d: "M12 11L13.13 11.38L13.63 11.88L14 13L13.25 13.88L13 14.63L12.63 14.88L12.13 14.88L12 15L10.88 14.63L10.38 14.13L10 13L10.38 11.88L10.88 11.38Z" }],
    ["path", { d: "M12 20h-7a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v3.5", fill: "none" }],
    ["path", { d: "M12 16a3 3 0 1 0 0 -6a3 3 0 0 0 0 6" }, undefined, "cut"],
    ["path", { d: "M19 22v-6", fill: "none" }, { r: "slide", x: 0, y: -1, a: 1.5, o: [19, 19] }],
    ["path", { d: "M22 19l-3 -3l-3 3", fill: "none" }, { r: "slide", x: 0, y: -1, a: 1.5, o: [19, 19] }],
  ],
});
