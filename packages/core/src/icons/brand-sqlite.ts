import { icon } from "../icon.js";

// Drawn after Simple Icons "sqlite" (CC0-1.0). SQLite is a trademark of its owner.
export const BrandSqlite = icon("BrandSqlite", "brand-sqlite", {
  nodes: [
    ["path", { d: "M12 19H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" }, { r: "press", a: 0.03, o: [8, 12] }],
    ["path", { d: "M12 16c4.5-1.5 8-6.5 8.5-13.5-4.5 2-7.5 6-8.5 11.5z" }, { r: "tilt", a: 8, o: [11, 21] }],
    ["path", { d: "M14.5 9.5 11 21" }, { r: "tilt", a: 8, o: [11, 21] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M16.38 3.88L14.88 5.38L13.88 6.63L12.13 9.75L11.88 10.75L11.5 11.5L11.5 11.88L11 13.5L11 16.25L11.25 16.63L11.25 16.88L11 17.25L10.88 18L4.88 18L4.5 17.88L4.13 17.5L4 17.13L4 4.88L4.13 4.5L4.5 4.13L4.88 4L16.25 4Z",
      },
      { r: "press", a: 0.03, o: [8, 12] },
    ],
    [
      "path",
      { d: "M19.13 4.38L19.25 4.38L19.25 4.63L19.13 4.75L18.63 7.13L17.38 10L16.13 11.88L14.38 13.5L15.5 9.88L15.5 9.25L15.13 8.75L15.25 8.25L16.25 6.88L17.75 5.38Z" },
      { r: "tilt", a: 8, o: [11, 21] },
    ],
    ["path", { d: "M12 19H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11", fill: "none" }, { r: "press", a: 0.03, o: [8, 12] }],
    ["path", { d: "M12 16c4.5-1.5 8-6.5 8.5-13.5-4.5 2-7.5 6-8.5 11.5z", fill: "none" }, { r: "tilt", a: 8, o: [11, 21] }],
    ["path", { d: "M16.43 5.27L14.94 6.94L13.94 8.47L13.12 10.16L12.47 12.01L12 14L12 16" }, { r: "tilt", a: 8, o: [11, 21] }, "cut"],
    ["path", { d: "M14.5 9.5 11 21", fill: "none" }, { r: "tilt", a: 8, o: [11, 21] }],
    ["path", { d: "M14.5 9.5L13.36 13.26" }, { r: "tilt", a: 8, o: [11, 21] }, "cut"],
  ],
});
