import { icon } from "../icon.js";

export const DatabaseWarning = icon("DatabaseWarning", "database-warning", {
  nodes: [
    ["path", { d: "M21 10.5V5" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M3 12a9 3 0 0 0 7.599 2.963" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M3 5v14a9 3 0 0 0 8.148 2.987" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }, { r: "float", a: 1, o: [12, 5] }],
    ["path", { d: "M17.13 14.5a1 1 0 0 1 1.74 0l3 5.25a1 1 0 0 1-.87 1.5h-6a1 1 0 0 1-.87-1.5z" }, { r: "shake", d: 0.1, a: 0.8, o: [18, 18] }],
    ["path", { d: "M18 17v1" }, { r: "pop", d: 0.25, o: [18, 17.5] }],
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
    ["path", { d: "M17 16.75L17 18.25L17.75 19L18.25 19L18.88 18.5L19 18.25L19 16.75L21 20.25L15 20.25Z" }, { r: "shake", d: 0.1, a: 0.8, o: [18, 18] }],
    ["path", { d: "M21 10.5V5", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M3 12a9 3 0 0 0 7.599 2.963", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M3 5v14a9 3 0 0 0 8.148 2.987", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", fill: "none" }, { r: "float", a: 1, o: [12, 5] }],
    ["path", { d: "M20.43 5.96L20.31 6.15L20.1 6.26" }, { r: "float", a: 1, o: [12, 5] }, "cut"],
    ["path", { d: "M3.9 6.26L3.69 6.15L3.57 5.96" }, { r: "float", a: 1, o: [12, 5] }, "cut"],
    ["path", { d: "M17.13 14.5a1 1 0 0 1 1.74 0l3 5.25a1 1 0 0 1-.87 1.5h-6a1 1 0 0 1-.87-1.5z", fill: "none" }, { r: "shake", d: 0.1, a: 0.8, o: [18, 18] }],
    ["path", { d: "M18 17v1", fill: "none" }, { r: "pop", d: 0.25, o: [18, 17.5] }],
  ],
});
