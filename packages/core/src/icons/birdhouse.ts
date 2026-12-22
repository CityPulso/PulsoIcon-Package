import { icon } from "../icon.js";

export const Birdhouse = icon("Birdhouse", "birdhouse", {
  svg: { r: "swing", a: 6, o: [12, 2] },
  nodes: [
    ["path", { d: "M12 18v4" }],
    ["path", { d: "m17 18 1.956-11.468" }],
    ["path", { d: "m3 8 7.82-5.615a2 2 0 0 1 2.36 0L21 8" }],
    ["path", { d: "M4 18h16" }],
    ["path", { d: "M7 18 5.044 6.532" }],
    ["circle", { cx: "12", cy: "10", r: "2" }, { r: "pop", d: 0.2, o: [12, 10] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.88 3L12.5 3.13L17.88 7L17.75 7.13L17.75 7.75L17.63 7.88L17.63 8.5L17.5 8.63L17.5 9.25L17.38 9.38L17.38 10L17.13 10.75L17.13 11.38L17 11.5L17 12.13L16.88 12.25L16.88 12.88L16.75 13L16.75 13.63L16.63 13.75L16.63 14.38L16.5 14.5L16.5 15.13L16.38 15.25L16.13 17L7.88 17L7.75 15.88L7.5 15.13L7.5 14.5L7.38 14.38L7.38 13.75L7.25 13.63L7.25 13L7.13 12.88L7.13 12.25L7 12.13L7 11.5L6.88 11.38L6.88 10.75L6.75 10.63L6.5 8.63L6.38 8.5L6.38 7.88L6.25 7.75L6.25 7.13L6.13 7L11.13 3.38Z",
      },
      { r: "pop", d: 0.2, o: [12, 10] },
    ],
    ["path", { d: "M12 9L12.63 9.25L13 10L12.75 10.63L12 11L11.38 10.75L11 10L11.25 9.38Z" }, { r: "pop", d: 0.2, o: [12, 10] }],
    ["path", { d: "M12 18v4" }, undefined, "line"],
    ["path", { d: "m17 18 1.956-11.468", fill: "none" }],
    ["path", { d: "m3 8 7.82-5.615a2 2 0 0 1 2.36 0L21 8", fill: "none" }],
    ["path", { d: "M4 18h16", fill: "none" }],
    ["path", { d: "M7 18 5.044 6.532", fill: "none" }],
    ["circle", { cx: "12", cy: "10", r: "2" }, { r: "pop", d: 0.2, o: [12, 10] }, "cut"],
  ],
});
