import { icon } from "../icon.js";

// Adapted from Tabler Icons "building-circus" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BuildingCircus = icon("BuildingCircus", "building-circus", {
  nodes: [
    ["path", { d: "M4 11h16" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M12 6.5c0 1 -5 4.5 -8 4.5" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M12 6.5c0 1 5 4.5 8 4.5" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M6 11c-.333 5.333 -1 8.667 -2 10h4c1 0 4 -4 4 -9v-1" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M18 11c.333 5.333 1 8.667 2 10h-4c-1 0 -4 -4 -4 -9v-1" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M12 7v-4l2 1h-2" }, { r: "swing", a: 12, o: [12, 7] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 8.25L13.5 9.5L14.5 10L9.5 10L10.5 9.5Z" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    [
      "path",
      {
        d: "M7 12L11 12L10.88 13.75L10.75 13.88L10.63 15L10 16.88L9.25 18.38L8.63 19.25L7.88 20L5.63 20L5.88 19.5L5.88 19.13L6.25 18L6.25 17.5L6.38 17.38L6.38 16.75L6.63 15.88L6.63 15L6.75 14.88L6.88 12.25Z",
      },
      { r: "press", d: 0.1, a: 0.04, o: [12, 21] },
    ],
    [
      "path",
      {
        d: "M13 12L17 12L17.13 12.25L17.25 14.88L17.38 15L17.38 15.88L17.5 16L17.63 17.38L17.75 17.5L17.75 18L17.88 18.13L18.13 19.5L18.38 20L16.13 20L15 18.75L14 16.88L13.63 15.88L13.63 15.5L13.25 14.38L13.25 13.88L13.13 13.75Z",
      },
      { r: "press", d: 0.1, a: 0.04, o: [12, 21] },
    ],
    ["path", { d: "M4 11h16" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }, "line"],
    ["path", { d: "M12 6.5c0 1 -5 4.5 -8 4.5", fill: "none" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M12 6.5c0 1 5 4.5 8 4.5", fill: "none" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M6 11c-.333 5.333 -1 8.667 -2 10h4c1 0 4 -4 4 -9v-1", fill: "none" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M11.37 15.95L11.87 13.82L12 11" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M18 11c.333 5.333 1 8.667 2 10h-4c-1 0 -4 -4 -4 -9v-1", fill: "none" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }],
    ["path", { d: "M12.63 15.95L12.13 13.82L12 11" }, { r: "press", d: 0.1, a: 0.04, o: [12, 21] }, "cut"],
    ["path", { d: "M12 7v-4l2 1h-2", fill: "none" }, { r: "swing", a: 12, o: [12, 7] }],
  ],
});
