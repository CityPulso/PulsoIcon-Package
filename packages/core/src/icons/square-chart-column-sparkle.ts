import { icon } from "../icon.js";

export const SquareChartColumnSparkle = icon("SquareChartColumnSparkle", "square-chart-column-sparkle", {
  nodes: [
    ["path", { d: "M11 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6" }, { r: "fade", o: [12, 12] }],
    ["path", { d: "M8 17v-3" }, { r: "grow", o: [8, 17] }],
    ["path", { d: "M12 17v-7" }, { r: "grow", d: 0.08, o: [12, 17] }],
    ["path", { d: "M16 17v-3" }, { r: "grow", d: 0.16, o: [16, 17] }],
    ["path", { d: "M18 2c.5 2.5 1.5 3.5 4 4-2.5.5-3.5 1.5-4 4-.5-2.5-1.5-3.5-4-4 2.5-.5 3.5-1.5 4-4z" }, { r: "twinkle", d: 0.2, o: [18, 6] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.88 4L10.88 4L10.88 11L11 11.13L11 12L8.88 13.38L8.25 13L7.75 13L7.13 13.5L7 13.75L7 17.25L7.13 17.5L7.75 18L8.25 18L8.88 17.5L9 17.25L9 13.75L11 12.5L11 17.25L11.75 18L12.5 17.88L13 17.25L13 13.13L15.63 13.13L15 13.75L15 17.25L15.75 18L16.5 17.88L17 17.25L17 13.75L16.38 13.13L20 13.13L20 19.13L19.88 19.5L19.5 19.88L19.13 20L4.88 20L4.5 19.88L4.13 19.5L4 19.13L4 4.88L4.13 4.5L4.5 4.13Z",
      },
      { r: "fade", o: [12, 12] },
    ],
    ["path", { d: "M11 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6", fill: "none" }, { r: "fade", o: [12, 12] }],
    ["path", { d: "M8 17v-3" }, { r: "grow", o: [8, 17] }, "cut"],
    ["path", { d: "M12 17v-7" }, { r: "grow", d: 0.08, o: [12, 17] }, "cut"],
    ["path", { d: "M16 17v-3" }, { r: "grow", d: 0.16, o: [16, 17] }, "cut"],
    ["path", { d: "M18 2c.5 2.5 1.5 3.5 4 4-2.5.5-3.5 1.5-4 4-.5-2.5-1.5-3.5-4-4 2.5-.5 3.5-1.5 4-4z" }, { r: "twinkle", d: 0.2, o: [18, 6] }],
  ],
});
