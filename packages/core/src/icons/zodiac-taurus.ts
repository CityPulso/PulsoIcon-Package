import { icon } from "../icon.js";

export const ZodiacTaurus = icon("ZodiacTaurus", "zodiac-taurus", {
  nodes: [
    ["circle", { cx: "12", cy: "15", r: "6" }, { r: "jelly", a: 0.08, o: [12, 15] }],
    ["path", { d: "M18 3A6 6 0 0 1 6 3" }, { r: "swing", a: 12, o: [12, 9] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 10L12.13 10.13L13.88 10.38L14.88 11.13L15.25 11.25L15.75 11.75L15.88 12.13L16.63 13.13L16.75 14.25L17 15L16.88 15.13L16.63 16.88L15.88 17.88L15.75 18.25L15.25 18.75L14.88 18.88L13.88 19.63L12.75 19.75L12 20L11.88 19.88L10.13 19.63L9.13 18.88L8.75 18.75L8.25 18.25L8.13 17.88L7.38 16.88L7.25 15.75L7 15L7.13 14.88L7.38 13.13L8.13 12.13L8.25 11.75L8.75 11.25L9.13 11.13L10.13 10.38L11.25 10.25Z",
      },
      { r: "jelly", a: 0.08, o: [12, 15] },
    ],
    ["circle", { cx: "12", cy: "15", r: "6", fill: "none" }, { r: "jelly", a: 0.08, o: [12, 15] }],
    ["path", { d: "M9.7 9.46L10.85 9.23" }, { r: "jelly", a: 0.08, o: [12, 15] }, "cut"],
    ["path", { d: "M13.15 9.23L14.3 9.46" }, { r: "jelly", a: 0.08, o: [12, 15] }, "cut"],
    ["path", { d: "M18 3A6 6 0 0 1 6 3", fill: "none" }, { r: "swing", a: 12, o: [12, 9] }],
  ],
});
