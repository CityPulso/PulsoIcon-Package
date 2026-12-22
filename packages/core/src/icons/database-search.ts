import { icon } from "../icon.js";

export const DatabaseSearch = icon("DatabaseSearch", "database-search", {
  nodes: [
    ["path", { d: "M21 11.693V5" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "m22 22-1.875-1.875" }, { r: "swing", d: 0.15, a: 15, o: [18, 18] }],
    ["path", { d: "M3 12a9 3 0 0 0 8.697 2.998" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M3 5v14a9 3 0 0 0 9.28 2.999" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["circle", { cx: "18", cy: "18", r: "3" }, { r: "swing", d: 0.15, a: 15, o: [18, 18] }],
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }, { r: "float", a: 1, o: [12, 5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.38 3L14.5 3.13L14.63 3.25L15.5 3.25L16.13 3.5L17.75 3.75L19.63 4.63L19.88 5L19.63 5.38L18.13 6.13L17.25 6.25L16.63 6.5L16.13 6.5L15.5 6.75L14.63 6.75L14.5 6.88L12.75 6.88L12.63 7L9.5 6.88L9.38 6.75L8.5 6.75L7.88 6.5L6.25 6.25L4.38 5.38L4.13 5L4.38 4.63L6.25 3.75L6.75 3.75L8.5 3.25L11.25 3.13Z",
      },
      { r: "float", a: 1, o: [12, 5] },
    ],
    [
      "path",
      { d: "M18 16L19.13 16.38L19.63 16.88L20 18L19.63 19.13L19.13 19.63L18 20L16.88 19.63L16.38 19.13L16 18L16.38 16.88L16.88 16.38Z" },
      { r: "swing", d: 0.15, a: 15, o: [18, 18] },
    ],
    ["path", { d: "M21 11.693V5", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "m22 22-1.875-1.875", fill: "none" }, { r: "swing", d: 0.15, a: 15, o: [18, 18] }],
    ["path", { d: "M3 12a9 3 0 0 0 8.697 2.998", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M3 5v14a9 3 0 0 0 9.28 2.999", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["circle", { cx: "18", cy: "18", r: "3", fill: "none" }, { r: "swing", d: 0.15, a: 15, o: [18, 18] }],
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", fill: "none" }, { r: "float", a: 1, o: [12, 5] }],
    ["path", { d: "M20.43 5.96L20.31 6.15L20.1 6.26" }, { r: "float", a: 1, o: [12, 5] }, "cut"],
    ["path", { d: "M3.9 6.26L3.69 6.15L3.57 5.96" }, { r: "float", a: 1, o: [12, 5] }, "cut"],
  ],
});
