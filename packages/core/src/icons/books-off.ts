import { icon } from "../icon.js";

// Adapted from Tabler Icons "books-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BooksOff = icon("BooksOff", "books-off", {
  nodes: [
    ["path", { d: "M9 9v10a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-14" }, { r: "lift", x: 0, y: -1, a: 0, o: [7, 12] }],
    ["path", { d: "M8 4a1 1 0 0 1 1 1" }, { r: "lift", x: 0, y: -1, a: 0, o: [7, 12] }],
    ["path", { d: "M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v4" }, { r: "lift", d: 0.08, x: 0, y: -1, a: 0, o: [11, 12] }],
    ["path", { d: "M13 13v6a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-10" }, { r: "lift", d: 0.08, x: 0, y: -1, a: 0, o: [11, 12] }],
    ["path", { d: "M5 8h3" }, { r: "lift", x: 0, y: -1, a: 0, o: [7, 12] }],
    ["path", { d: "M9 16h4" }, { r: "lift", d: 0.08, x: 0, y: -1, a: 0, o: [11, 12] }],
    [
      "path",
      { d: "M14.254 10.244l-1.218 -4.424a1.02 1.02 0 0 1 .634 -1.219l.133 -.041l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.236 11.75" },
      { r: "tilt", d: 0.16, a: 6, o: [17, 20] },
    ],
    ["path", { d: "M19.585 19.589l-1.572 .38c-.562 .136 -1.133 -.19 -1.282 -.731l-.952 -3.458" }, { r: "tilt", d: 0.16, a: 6, o: [17, 20] }],
    ["path", { d: "M14 9l4 -1" }, { r: "tilt", d: 0.16, a: 6, o: [17, 20] }],
    ["path", { d: "M19.207 15.199l.716 -.18" }, { r: "tilt", d: 0.16, a: 6, o: [17, 20] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M16.13 5L16.38 5.25L16.38 5.63L16.63 6.13L16.88 7.25L14.63 7.75L14.25 6.13L14 5.63Z" }, { r: "tilt", d: 0.16, a: 6, o: [17, 20] }],
    ["path", { d: "M6 9L7.63 9L8 9.38L8 19L6 19Z" }, { r: "lift", x: 0, y: -1, a: 0, o: [7, 12] }],
    ["path", { d: "M10 11.38L12 13.38L12 15L10 15Z" }, { r: "lift", d: 0.08, x: 0, y: -1, a: 0, o: [11, 12] }],
    ["path", { d: "M10 17L12 17L12 19L10 19Z" }, { r: "lift", d: 0.08, x: 0, y: -1, a: 0, o: [11, 12] }],
    ["path", { d: "M9 9v10a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-14", fill: "none" }, { r: "lift", x: 0, y: -1, a: 0, o: [7, 12] }],
    ["path", { d: "M9 9.75L8.98 19.2" }, { r: "lift", x: 0, y: -1, a: 0, o: [7, 12] }, "cut"],
    ["path", { d: "M8 4a1 1 0 0 1 1 1", fill: "none" }, { r: "lift", x: 0, y: -1, a: 0, o: [7, 12] }],
    ["path", { d: "M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v4", fill: "none" }, { r: "lift", d: 0.08, x: 0, y: -1, a: 0, o: [11, 12] }],
    ["path", { d: "M13 13v6a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-10", fill: "none" }, { r: "lift", d: 0.08, x: 0, y: -1, a: 0, o: [11, 12] }],
    ["path", { d: "M9.02 19.2L9 9.75" }, { r: "lift", d: 0.08, x: 0, y: -1, a: 0, o: [11, 12] }, "cut"],
    ["path", { d: "M5 8h3", fill: "none" }, { r: "lift", x: 0, y: -1, a: 0, o: [7, 12] }],
    ["path", { d: "M9 16h4" }, { r: "lift", d: 0.08, x: 0, y: -1, a: 0, o: [11, 12] }, "line"],
    [
      "path",
      { d: "M14.254 10.244l-1.218 -4.424a1.02 1.02 0 0 1 .634 -1.219l.133 -.041l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.236 11.75", fill: "none" },
      { r: "tilt", d: 0.16, a: 6, o: [17, 20] },
    ],
    ["path", { d: "M19.585 19.589l-1.572 .38c-.562 .136 -1.133 -.19 -1.282 -.731l-.952 -3.458", fill: "none" }, { r: "tilt", d: 0.16, a: 6, o: [17, 20] }],
    ["path", { d: "M14 9l4 -1", fill: "none" }, { r: "tilt", d: 0.16, a: 6, o: [17, 20] }],
    ["path", { d: "M19.207 15.199l.716 -.18", fill: "none" }, { r: "tilt", d: 0.16, a: 6, o: [17, 20] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
