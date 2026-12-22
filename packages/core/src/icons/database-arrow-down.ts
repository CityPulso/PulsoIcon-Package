import { icon } from "../icon.js";

export const DatabaseArrowDown = icon("DatabaseArrowDown", "database-arrow-down", {
  nodes: [
    ["path", { d: "m16 19 3 3 3-3" }, { r: "bounce", d: 0.15, y: 1, a: 2, o: [19, 19] }],
    ["path", { d: "M19 16v6" }, { r: "bounce", d: 0.15, y: 1, a: 2, o: [19, 19] }],
    ["path", { d: "M21 12.536V5" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M3 12A9 3 0 0 0 15.182 14.806" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M3 5V19A9 3 0 0 0 13.318 21.968" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }, { r: "float", a: 1, o: [12, 5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.38 3L15.5 3.25L15.63 3.38L18 3.88L17.88 4L17.88 6.13L17.75 6.25L17.25 6.25L15.5 6.75L14.63 6.75L14.5 6.88L12.75 6.88L12.63 7L9.5 6.88L9.38 6.75L8.5 6.75L7.88 6.5L7.38 6.5L7.25 6.38L5.88 6.13L4.38 5.38L4.13 5L4.38 4.63L6.25 3.75L6.75 3.75L8.5 3.25L11.25 3.13Z",
      },
      { r: "float", a: 1, o: [12, 5] },
    ],
    [
      "path",
      {
        d: "M4 7.5L5.25 8.13L7.38 8.5L8 8.75L10.75 8.88L10.88 9L15 8.88L15.13 8.75L16 8.75L17.88 8.25L17.88 13.5L18 13.88L17 14.25L16 14.38L15.38 13.75L13.5 13.88L13.38 14L10.75 14L10.63 13.88L9.13 13.88L8.38 13.63L7.75 13.63L5.5 13L4.5 12.5L4 11.88Z",
      },
      { r: "float", a: 1, o: [12, 5] },
    ],
    ["path", { d: "m16 19 3 3 3-3", fill: "none" }, { r: "bounce", d: 0.15, y: 1, a: 2, o: [19, 19] }],
    ["path", { d: "M19 16v6", fill: "none" }, { r: "bounce", d: 0.15, y: 1, a: 2, o: [19, 19] }],
    ["path", { d: "M3 12A9 3 0 0 0 15.182 14.806", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M3 5V19A9 3 0 0 0 13.318 21.968", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", fill: "none" }, { r: "float", a: 1, o: [12, 5] }],
    ["path", { d: "M19.01 6.8L18.36 7.12L15.44 7.77L12 8L8.56 7.77L5.64 7.12L3.69 6.15L3.57 5.96" }, { r: "float", a: 1, o: [12, 5] }, "cut"],
    ["path", { d: "M21 12.536V5", fill: "none" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
  ],
});
